import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'

const control =
  'block w-full rounded-[5px] border border-[#dde0d3] bg-cream px-[13px] text-[14px] text-ink placeholder:text-slate focus:border-forest focus:outline-none'

type FieldProps = { label: string; className?: string } & (
  | { multiline?: false; inputProps: InputHTMLAttributes<HTMLInputElement> }
  | { multiline: true; inputProps: TextareaHTMLAttributes<HTMLTextAreaElement> }
)

export function FormField({ label, className = '', ...field }: FieldProps) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-[14px] leading-4 font-semibold">{label}</span>
      {field.multiline ? (
        <textarea {...field.inputProps} className={`${control} h-[76px] resize-none pt-3 leading-5`} />
      ) : (
        <input {...field.inputProps} className={`${control} h-[46px]`} />
      )}
    </label>
  )
}
