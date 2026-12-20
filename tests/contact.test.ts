import assert from 'node:assert/strict'
import { afterEach, mock, test } from 'node:test'
import nodemailer from 'nodemailer'
import { submitContact } from '../src/lib/submitContact'

const originalEnv = { ...process.env }
afterEach(() => {
  process.env = { ...originalEnv }
  mock.restoreAll()
})

function form(body = 'Hello, I have a project to discuss.') {
  const data = new FormData()
  for (const [key, value] of Object.entries({ name: 'Visitor', respond: 'visitor@example.com', subject: 'Hello', body })) {
    data.set(key, value)
  }
  return data
}

test('missing or blank IP header configuration throws before sending mail', async () => {
  const smtp = mock.method(nodemailer, 'createTransport', () => { throw new Error('Unexpected SMTP call') })
  delete process.env.CONTACT_IP_HEADER
  await assert.rejects(submitContact(form(), new Headers()), /CONTACT_IP_HEADER must be configured/)
  process.env.CONTACT_IP_HEADER = '  '
  await assert.rejects(submitContact(form(), new Headers()), /CONTACT_IP_HEADER must be configured/)
  assert.equal(smtp.mock.callCount(), 0)
})

test('trusted IPs retain separate daily allowances that expire after 24 hours', async () => {
  process.env.CONTACT_IP_HEADER = 'x-real-ip'
  let now = Date.now()
  mock.method(Date, 'now', () => now)
  const first = new Headers({ 'x-real-ip': '192.0.2.1' })
  const second = new Headers({ 'x-real-ip': '192.0.2.2' })
  assert.equal((await submitContact(new FormData(), first)).retryAfter, undefined)
  assert.equal((await submitContact(new FormData(), first)).retryAfter, 86400)
  assert.equal((await submitContact(new FormData(), second)).retryAfter, undefined)
  now += 86400 * 1000
  assert.equal((await submitContact(new FormData(), first)).retryAfter, undefined)
})

test('accepts a 1,000-character message and rejects 1,001 before SMTP', async () => {
  process.env.CONTACT_IP_HEADER = 'x-real-ip'
  process.env.GMAIL_USER = 'sender@gmail.com'
  process.env.GMAIL_APP_PASSWORD = 'dummy-app-password'
  const sendMail = mock.fn(async () => ({}))
  mock.method(nodemailer, 'createTransport', () => ({ sendMail }) as unknown as ReturnType<typeof nodemailer.createTransport>)
  assert.equal((await submitContact(form('a'.repeat(1000)), new Headers({ 'x-real-ip': '192.0.2.3' }))).status, 'success')
  const result = await submitContact(form('a'.repeat(1001)), new Headers({ 'x-real-ip': '192.0.2.4' }))
  assert.equal(result.status, 'error')
  assert.match(result.message, /10-1,000 characters/)
  assert.equal(sendMail.mock.callCount(), 1)
})
