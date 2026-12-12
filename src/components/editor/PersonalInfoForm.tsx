import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { ImageIcon } from 'lucide-react'
import { useResumeStore } from '../../store/useResumeStore'
import { Field, TextInput, SectionShell } from '../ui/FormControls'
import { RichTextField } from '../ui/RichText'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function PersonalInfoForm() {
  const personal = useResumeStore((s) => s.data.personal)
  const updatePersonal = useResumeStore((s) => s.updatePersonal)
  const template = useResumeStore((s) => s.template)
  const templateFamily = useResumeStore((s) => s.templateFamily)
  // The LaTex Code Resume has no photo in its layout.
  const showPhoto = template === 'resume' && templateFamily !== 'raw'
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const emailError = touched.email && personal.email && !EMAIL_RE.test(personal.email) ? 'Enter a valid email address' : undefined
  const nameError = touched.name && !personal.name ? 'Name is required' : undefined

  const markTouched = (k: string) => setTouched((t) => ({ ...t, [k]: true }))

  const handlePhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => updatePersonal({ photo: reader.result as string })
    reader.readAsDataURL(file)
  }

  return (
    <SectionShell title="" description="This appears at the top of your document.">
      {showPhoto && (
        <Field label="Photo" htmlFor="pi-photo" hint="Optional - shown in the Resume sidebar">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-md bg-gray-100 border border-gray-200 overflow-hidden flex items-center justify-center shrink-0 dark:bg-gray-800 dark:border-gray-700">
              {personal.photo ? (
                <img src={personal.photo} alt="" className="w-full h-full object-cover" />
              ) : (
                <ImageIcon size={20} className="text-gray-300 dark:text-gray-600" />
              )}
            </div>
            <div className="flex items-center gap-2">
              <label className="cursor-pointer px-3 py-1.5 text-xs font-semibold rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800">
                Upload
                <input id="pi-photo" type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
              </label>
              {personal.photo && (
                <button
                  type="button"
                  onClick={() => updatePersonal({ photo: undefined })}
                  className="px-3 py-1.5 text-xs font-semibold rounded-md border border-red-200 text-red-500 hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950"
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        </Field>
      )}
      <Field label="Full Name" htmlFor="pi-name" error={nameError}>
        <TextInput
          id="pi-name"
          value={personal.name}
          onChange={(e) => updatePersonal({ name: e.target.value })}
          onBlur={() => markTouched('name')}
          placeholder="Jane Doe"
        />
      </Field>
      <Field label="Professional Title" htmlFor="pi-title" hint="Optional">
        <TextInput
          id="pi-title"
          value={personal.title}
          onChange={(e) => updatePersonal({ title: e.target.value })}
          placeholder="Senior Product Designer"
        />
      </Field>
      <div className="flex flex-col gap-2">
        <Field label="Email" htmlFor="pi-email" error={emailError}>
          <TextInput
            id="pi-email"
            type="email"
            value={personal.email}
            onChange={(e) => updatePersonal({ email: e.target.value })}
            onBlur={() => markTouched('email')}
            placeholder="jane@example.com"
            invalid={!!emailError}
          />
        </Field>
        <Field label="Phone" htmlFor="pi-phone">
          <TextInput
            id="pi-phone"
            value={personal.phone}
            onChange={(e) => updatePersonal({ phone: e.target.value })}
            placeholder="+91 98765 43210"
          />
        </Field>
      </div>
      <Field label="Location" htmlFor="pi-location">
        <TextInput
          id="pi-location"
          value={personal.location}
          onChange={(e) => updatePersonal({ location: e.target.value })}
          placeholder="City, State"
        />
      </Field>
      <div className="flex w-full flex-col gap-2">
        <Field label="Website" htmlFor="pi-website" hint="Optional">
          <RichTextField
            className="w-full"
            value={personal.website ?? ''}
            onChange={(value) => updatePersonal({ website: value })}
            placeholder="yoursite.com"
          />
        </Field>
        <Field label="LinkedIn" htmlFor="pi-linkedin" hint="Optional">
          <RichTextField
            className="w-full"
            value={personal.linkedin ?? ''}
            onChange={(value) => updatePersonal({ linkedin: value })}
            placeholder="linkedin.com/in/you"
          />
        </Field>
      </div>
      {template === 'resume' && (
        <Field label="GitHub" htmlFor="pi-github" hint="Optional">
          <RichTextField
            value={personal.github ?? ''}
            onChange={(value) => updatePersonal({ github: value })}
            placeholder="github.com/you"
          />
        </Field>
      )}
      <details className="group">
        <summary className="cursor-pointer text-xs font-semibold text-blue-600 select-none dark:text-blue-400">
          More personal details (Date of Birth, Gender, Nationality)
        </summary>
        <div className="mt-2 grid grid-cols-3 gap-2">
          <Field label="Date of Birth" htmlFor="pi-dob">
            <TextInput
              id="pi-dob"
              value={personal.dateOfBirth ?? ''}
              onChange={(e) => updatePersonal({ dateOfBirth: e.target.value })}
              placeholder="DD/MM/YYYY"
            />
          </Field>
          <Field label="Gender" htmlFor="pi-gender">
            <TextInput
              id="pi-gender"
              value={personal.gender ?? ''}
              onChange={(e) => updatePersonal({ gender: e.target.value })}
            />
          </Field>
          <Field label="Nationality" htmlFor="pi-nationality">
            <TextInput
              id="pi-nationality"
              value={personal.nationality ?? ''}
              onChange={(e) => updatePersonal({ nationality: e.target.value })}
            />
          </Field>
        </div>
      </details>
      {template === 'cv' && (
        <details className="group">
          <summary className="cursor-pointer text-xs font-semibold text-blue-600 select-none dark:text-blue-400">
            Academic details (Institution, Google Scholar, ORCID)
          </summary>
          <div className="mt-2 flex flex-col gap-2">
            <Field label="Institution" htmlFor="pi-institution" hint="Optional">
              <TextInput
                id="pi-institution"
                value={personal.institution ?? ''}
                onChange={(e) => updatePersonal({ institution: e.target.value })}
                placeholder="Stanford University · Stanford, CA"
              />
            </Field>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Google Scholar" htmlFor="pi-scholar" hint="Optional">
                <TextInput
                  id="pi-scholar"
                  value={personal.googleScholar ?? ''}
                  onChange={(e) => updatePersonal({ googleScholar: e.target.value })}
                  placeholder="scholar.google.com/..."
                />
              </Field>
              <Field label="ORCID" htmlFor="pi-orcid" hint="Optional">
                <TextInput
                  id="pi-orcid"
                  value={personal.orcid ?? ''}
                  onChange={(e) => updatePersonal({ orcid: e.target.value })}
                  placeholder="0000-0002-1234-5678"
                />
              </Field>
            </div>
          </div>
        </details>
      )}
    </SectionShell>
  )
}
