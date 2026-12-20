import nodemailer from 'nodemailer'
import { createRateLimiter } from './createRateLimiter'

const limitClient = createRateLimiter(1, 24 * 60 * 60 * 1000)
const limitDelivery = createRateLimiter(20, 10 * 60 * 1000)
const emailPattern = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/
// eslint-disable-next-line no-control-regex -- Reject control characters in mail headers.
const singleLine = /[\u0000-\u001f\u007f]/

export interface ContactState {
  status: 'idle' | 'success' | 'error'
  message: string
  retryAfter?: number
}

function reply(message: string, status: 'success' | 'error', retryAfter?: number): ContactState {
  return { status, message, ...(retryAfter ? { retryAfter } : {}) }
}

export async function submitContact(formData: FormData, requestHeaders: Headers): Promise<ContactState> {
  // Rate limit IP address
  const ipHeader = process.env.TRUSTED_IP_HEADER?.trim()
  if (!ipHeader) throw new Error('TRUSTED_IP_HEADER must be configured for contact form submissions.')
  const ip = requestHeaders.get(ipHeader)!
  const retryAfter = limitClient(ip)
  if (retryAfter) return reply('Only one submission is allowed per visitor every 24 hours. Please try again later.', 'error', retryAfter)

  // Quietly discard submissions that fill the hidden honeypot.
  const website = formData.get('website')
  if (typeof website === 'string' && website.trim()) return reply('Your message has been sent.', 'success')
  
  // Parse and validate form data.
  const name = formData.get('name')
  const respond = formData.get('respond')
  const subject = formData.get('subject')
  const body = formData.get('body')
  if (typeof name !== 'string' || typeof respond !== 'string' || typeof subject !== 'string' || typeof body !== 'string') {
    return reply('Please complete all fields.', 'error')
  }

  const sender = name.trim()
  const email = respond.trim()
  const title = subject.trim()
  const message = body.trim()
  if (!sender || sender.length > 100 || singleLine.test(sender) || email.length > 254 || singleLine.test(email) || !emailPattern.test(email)
    || !title || title.length > 150 || singleLine.test(title) || message.length < 10 || message.length > 1000
    // eslint-disable-next-line no-control-regex -- Allow newlines/tabs, reject other control characters.
    || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(message)) {
    return reply('Enter a valid name, email, subject, and message (10-1,000 characters).', 'error')
  }
  if ((message.match(/https?:\/\//gi) || []).length > 3) return reply('Please include no more than three links.', 'error')

  // Prepare and send the email.
  const user = process.env.GMAIL_USER?.trim()
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '')
  const to = process.env.CONTACT_TO?.trim() || user
  if (!user || singleLine.test(user) || !emailPattern.test(user) || !pass || !to || singleLine.test(to) || !emailPattern.test(to)) {
    return reply('Email is temporarily unavailable. Please try again later.', 'error')
  }
  const deliveryRetry = limitDelivery('all')
  if (deliveryRetry) return reply('Too many messages. Please try again later.', 'error', deliveryRetry)

  try {
    const transport = nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    })
    await transport.sendMail({
      from: { name: 'Portfolio (byancey.com)', address: user },
      to,
      replyTo: { name: sender, address: email },
      subject: `[Portfolio] ${title}`,
      text: `Name: ${sender}\nEmail: ${email}\n\n${message}`,
      disableFileAccess: true,
      disableUrlAccess: true,
    })
    return reply('Your message has been sent.', 'success')
  } catch {
    // SMTP errors can contain credentials or message content; do not expose them.
    return reply('Could not send your message. Please try again later.', 'error')
  }
}
