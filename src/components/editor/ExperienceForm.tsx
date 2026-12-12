import { useResumeStore } from '../../store/useResumeStore'
import { Field, TextInput, TextArea, SectionShell, EntryCard, AddButton } from '../ui/FormControls'

export function ExperienceForm() {
  const experience = useResumeStore((s) => s.data.experience)
  const addExperience = useResumeStore((s) => s.addExperience)
  const updateExperience = useResumeStore((s) => s.updateExperience)
  const removeExperience = useResumeStore((s) => s.removeExperience)
  const reorderExperience = useResumeStore((s) => s.reorderExperience)

  return (
    <SectionShell title="" description="Add each role, most recent first. Leave empty to omit this section.">
      {experience.map((job, i) => (
        <EntryCard
          key={job.id}
          title={job.company || `Experience ${i + 1}`}
          onRemove={() => removeExperience(job.id)}
          onMoveUp={() => reorderExperience(i, i - 1)}
          onMoveDown={() => reorderExperience(i, i + 1)}
          canMoveUp={i > 0}
          canMoveDown={i < experience.length - 1}
        >
          <div className="grid grid-cols-2 gap-2">
            <Field label="Company" htmlFor={`exp-company-${job.id}`}>
              <TextInput id={`exp-company-${job.id}`} value={job.company} onChange={(e) => updateExperience(job.id, { company: e.target.value })} />
            </Field>
            <Field label="Position" htmlFor={`exp-position-${job.id}`}>
              <TextInput id={`exp-position-${job.id}`} value={job.position} onChange={(e) => updateExperience(job.id, { position: e.target.value })} />
            </Field>
          </div>
          <Field label="Location" htmlFor={`exp-location-${job.id}`} hint="Optional">
            <TextInput id={`exp-location-${job.id}`} value={job.location ?? ''} onChange={(e) => updateExperience(job.id, { location: e.target.value })} />
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Start Date" htmlFor={`exp-start-${job.id}`}>
              <TextInput id={`exp-start-${job.id}`} value={job.startDate} onChange={(e) => updateExperience(job.id, { startDate: e.target.value })} placeholder="Mon YYYY" />
            </Field>
            <Field label="End Date" htmlFor={`exp-end-${job.id}`}>
              <TextInput
                id={`exp-end-${job.id}`}
                value={job.endDate}
                onChange={(e) => updateExperience(job.id, { endDate: e.target.value })}
                placeholder="Mon YYYY"
                disabled={job.current}
              />
            </Field>
          </div>
          <label className="flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-400">
            <input
              type="checkbox"
              checked={!!job.current}
              onChange={(e) => updateExperience(job.id, { current: e.target.checked })}
              className="rounded border-gray-300 dark:border-gray-600 dark:bg-gray-800"
            />
            I currently work here
          </label>
          <Field label="Description" htmlFor={`exp-desc-${job.id}`} hint="Optional">
            <TextArea id={`exp-desc-${job.id}`} rows={2} value={job.description ?? ''} onChange={(e) => updateExperience(job.id, { description: e.target.value })} />
          </Field>
          <Field label="Key Responsibilities" htmlFor={`exp-highlights-${job.id}`} hint="One per line">
            <TextArea
              id={`exp-highlights-${job.id}`}
              rows={4}
              value={job.highlights.join('\n')}
              onChange={(e) => updateExperience(job.id, { highlights: e.target.value.split('\n') })}
              placeholder="Led a team of 10...&#10;Increased revenue by 20%..."
            />
          </Field>
        </EntryCard>
      ))}
      <AddButton label="Add Experience" onClick={addExperience} />
    </SectionShell>
  )
}
