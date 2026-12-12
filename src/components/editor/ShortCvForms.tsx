import { useResumeStore, EMPTY_ARRAY } from '../../store/useResumeStore'
import { TextInput, TextArea, Field, SectionShell, IconButton, AddButton } from '../ui/FormControls'
import { RichTextField } from '../ui/RichText'

/** Dedicated editor fields for the Preferred Short CV (ditto "Alex Chen")
 * design only - kept separate from the shared forms used by the other
 * templates because this design's fields genuinely differ (e.g. Skills here
 * are plain name-only chips, with no proficiency level or category, unlike
 * every other template's Skills section). */

export function ShortCvProfileForm() {
  const summary = useResumeStore((s) => s.data.summary ?? '')
  const setSummary = useResumeStore((s) => s.setSummary)

  return (
    <SectionShell description="A short professional summary - shown as the Profile paragraph under the header rule.">
      <Field label="Profile" htmlFor="short-cv-profile">
        <TextArea
          id="short-cv-profile"
          rows={5}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Product Manager with 6+ years building data-driven B2B SaaS products..."
        />
      </Field>
    </SectionShell>
  )
}

export function ShortCvSkillsForm() {
  const skills = useResumeStore((s) => s.data.skills)
  const addSkill = useResumeStore((s) => s.addSkill)
  const updateSkill = useResumeStore((s) => s.updateSkill)
  const removeSkill = useResumeStore((s) => s.removeSkill)
  const reorderSkill = useResumeStore((s) => s.reorderSkill)

  return (
    <SectionShell description="Each skill renders as a small chip - no proficiency level or category, just the name, matching the reference design.">
      {skills.map((skill, i) => (
        <div key={skill.id} className="flex items-center gap-1.5">
          <TextInput
            value={skill.name}
            onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
            placeholder="e.g. Product Strategy"
            className="flex-1"
          />
          <IconButton label="Move up" onClick={() => reorderSkill(i, i - 1)} disabled={i === 0} />
          <IconButton label="Move down" onClick={() => reorderSkill(i, i + 1)} disabled={i === skills.length - 1} />
          <IconButton label="Delete" onClick={() => removeSkill(skill.id)} variant="danger" />
        </div>
      ))}
      <AddButton label="Add Skill" onClick={addSkill} />
    </SectionShell>
  )
}

export function ShortCvCertificationsForm() {
  const certifications = useResumeStore((s) => s.data.certifications ?? EMPTY_ARRAY)
  const certificationColumns = useResumeStore((s) => s.data.certificationColumns ?? 2)
  const setCertificationColumns = useResumeStore((s) => s.setCertificationColumns)
  const addCertification = useResumeStore((s) => s.addCertification)
  const updateCertification = useResumeStore((s) => s.updateCertification)
  const removeCertification = useResumeStore((s) => s.removeCertification)
  const reorderCertification = useResumeStore((s) => s.reorderCertification)

  return (
    <SectionShell description="Optional. Shown inline under Education as a single line, separated by dots - issuer and year are optional.">
      <div className="flex items-center justify-between rounded-md border border-gray-200 px-3 py-2 dark:border-gray-700">
        <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">Layout</span>
        <select
          value={certificationColumns}
          onChange={(e) => setCertificationColumns(Number(e.target.value) === 1 ? 1 : 2)}
          className="rounded-md border border-gray-300 bg-white px-2 py-1 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          aria-label="Certification columns"
        >
          <option value={1}>1 column</option>
          <option value={2}>2 columns</option>
        </select>
      </div>
      {certifications.map((c, i) => (
        <div key={c.id} className="grid grid-cols-[1fr_1fr_70px_auto] gap-1.5 items-start">
          <RichTextField
            value={c.name}
            onChange={(value) => updateCertification(c.id, { name: value })}
            placeholder="Certification name"
            defaultBold
          />
          <TextInput value={c.issuer ?? ''} onChange={(e) => updateCertification(c.id, { issuer: e.target.value })} placeholder="Issuer (optional)" />
          <TextInput value={c.year ?? ''} onChange={(e) => updateCertification(c.id, { year: e.target.value })} placeholder="Year" />
          <div className="flex gap-1">
            <IconButton label="Move up" onClick={() => reorderCertification(i, i - 1)} disabled={i === 0} />
            <IconButton label="Delete" onClick={() => removeCertification(c.id)} variant="danger" />
          </div>
        </div>
      ))}
      <AddButton label="Add Certification" onClick={addCertification} />
    </SectionShell>
  )
}

export function ShortCvLanguagesForm() {
  const languages = useResumeStore((s) => s.data.languages ?? EMPTY_ARRAY)
  const languageLayout = useResumeStore((s) => s.data.languageLayout ?? 'row')
  const setLanguageLayout = useResumeStore((s) => s.setLanguageLayout)
  const addLanguage = useResumeStore((s) => s.addLanguage)
  const updateLanguage = useResumeStore((s) => s.updateLanguage)
  const removeLanguage = useResumeStore((s) => s.removeLanguage)
  const reorderLanguage = useResumeStore((s) => s.reorderLanguage)

  return (
    <SectionShell description="Optional. Shown as 'Name (Level)' in the Additional grid, e.g. 'Mandarin (Fluent)'.">
      <div className="flex items-center justify-between rounded-md border border-gray-200 px-3 py-2 dark:border-gray-700">
        <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">Layout</span>
        <select
          value={languageLayout}
          onChange={(e) => setLanguageLayout(e.target.value === 'column' ? 'column' : 'row')}
          className="rounded-md border border-gray-300 bg-white px-2 py-1 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          aria-label="Language layout"
        >
          <option value="row">Row</option>
          <option value="column">Column</option>
        </select>
      </div>
      {languages.map((l, i) => (
        <div key={l.id} className="grid grid-cols-[1fr_1fr_auto] gap-1.5 items-center">
          <TextInput value={l.name} onChange={(e) => updateLanguage(l.id, { name: e.target.value })} placeholder="Language" />
          <TextInput value={l.level ?? ''} onChange={(e) => updateLanguage(l.id, { level: e.target.value })} placeholder="Native / Fluent / ..." />
          <div className="flex gap-1">
            <IconButton label="Move up" onClick={() => reorderLanguage(i, i - 1)} disabled={i === 0} />
            <IconButton label="Delete" onClick={() => removeLanguage(l.id)} variant="danger" />
          </div>
        </div>
      ))}
      <AddButton label="Add Language" onClick={addLanguage} />
    </SectionShell>
  )
}
