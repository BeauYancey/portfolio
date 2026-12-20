'use client'

import { useActionState } from 'react'
import { sendContact } from '../app/actions/contact'
import type { ContactState } from '../lib/submitContact'

const initialState: ContactState = { status: 'idle', message: '' }

async function submit(previousState: ContactState, formData: FormData): Promise<ContactState> {
  try {
    return await sendContact(previousState, formData)
  } catch {
    return { status: 'error', message: 'Unable to confirm delivery. Please check your connection and try again later.' }
  }
}

function ContactForm() {
  const [state, formAction, sending] = useActionState(submit, initialState)

  return (
    <form className="form" action={formAction} aria-busy={sending}>
      <div className="input-group">
        <label className="input-title" htmlFor="contact-name">Your Name</label>
        <input className="input-text" id="contact-name" name="name" type="text" autoComplete="name" maxLength={100} required />
      </div>
      <div className="input-group">
        <label className="input-title" htmlFor="contact-email">Your Email</label>
        <input className="input-text" id="contact-email" name="respond" type="email" autoComplete="email" maxLength={254} required />
      </div>
      <div className="input-group">
        <label className="input-title" htmlFor="contact-subject">Subject</label>
        <input className="input-text" id="contact-subject" name="subject" type="text" maxLength={150} required />
      </div>
      <div className="input-group">
        <label className="input-title" htmlFor="contact-body">Message</label>
        <textarea className="input-text" id="contact-body" name="body" rows={6} minLength={10} maxLength={1000} required />
      </div>
      <div className="contact-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div role="status" aria-live="polite">
        {state.status === 'success' && state.message}
        {state.status === 'error' && <p className="send-error">{state.message}</p>}
      </div>
      <button className="btn" type="submit" disabled={sending}>
        {sending ? 'Sending…' : 'Send'}
      </button>
    </form>
  )
}

export default ContactForm
