'use server'

import { headers } from 'next/headers'
import { submitContact } from '../../lib/submitContact'
import type { ContactState } from '../../lib/submitContact'

export async function sendContact(_previousState: ContactState, formData: FormData): Promise<ContactState> {
  return submitContact(formData, await headers())
}
