import type { FormEvent } from 'react'
import { CONTACT_EMAIL } from '../../data/home'
import { Arrow } from '../ui/Arrow'
import { Button } from '../ui/Button'
import { FormField } from '../ui/FormField'

/** There is no backend yet, so an inquiry opens as a pre-filled email draft. */
function openEmailDraft(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const data = new FormData(event.currentTarget)
  const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}\n${data.get('phone')}`
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Project inquiry')}&body=${encodeURIComponent(body)}`
}

export function ContactForm() {
  return (
    <form onSubmit={openEmailDraft} className="rounded-[10px] border border-[#dfe3d6] bg-white px-[26px] pt-[26px] pb-[23px]">
      <div className="grid gap-x-3 gap-y-4 sm:grid-cols-2">
        <FormField label="Name" inputProps={{ name: 'name', placeholder: 'Your name', autoComplete: 'name', required: true }} />
        <FormField
          label="Mobile number"
          inputProps={{ name: 'phone', type: 'tel', placeholder: 'Your phone number', autoComplete: 'tel' }}
        />
        <FormField
          label="Email"
          className="sm:col-span-2"
          inputProps={{ name: 'email', type: 'email', placeholder: 'you@company.com', autoComplete: 'email', required: true }}
        />
        <FormField
          label="Message"
          className="sm:col-span-2"
          multiline
          inputProps={{ name: 'message', placeholder: 'Tell us about your project...', required: true }}
        />
      </div>
      <Button type="submit" size="sm" className="mt-[13px] gap-[9px] !text-[13.5px]">
        Send inquiry
        <Arrow />
      </Button>
    </form>
  )
}
