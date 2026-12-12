import { useResumeStore } from '../../store/useResumeStore'
import { Field, TextInput, TextArea, SectionShell, EntryCard, AddButton } from '../ui/FormControls'

export function EducationForm() {
  const education = useResumeStore((s) => s.data.education)
  const addEducation = useResumeStore((s) => s.addEducation)
  const updateEducation = useResumeStore((s) => s.updateEducation)
  const removeEducation = useResumeStore((s) => s.removeEducation)
  const reorderEducation = useResumeStore((s) => s.reorderEducation)

  return (
    <SectionShell title="" description="Add your degrees, most recent first. Leave empty to omit this section.">
      {education.map((edu, i) => (
        <EntryCard
          key={edu.id}
          title={edu.institution || `Education ${i + 1}`}
          onRemove={() => removeEducation(edu.id)}
          onMoveUp={() => reorderEducation(i, i - 1)}
          onMoveDown={() => reorderEducation(i, i + 1)}
          canMoveUp={i > 0}
          canMoveDown={i < education.length - 1}
        >
          <Field label="Institution" htmlFor={`edu-inst-${edu.id}`}>
            <TextInput id={`edu-inst-${edu.id}`} value={edu.institution} onChange={(e) => updateEducation(edu.id, { institution: e.target.value })} />
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Degree" htmlFor={`edu-degree-${edu.id}`}>
              <TextInput id={`edu-degree-${edu.id}`} value={edu.degree} onChange={(e) => updateEducation(edu.id, { degree: e.target.value })} />
            </Field>
            <Field label="Field of Study" htmlFor={`edu-field-${edu.id}`} hint="Optional">
              <TextInput id={`edu-field-${edu.id}`} value={edu.field ?? ''} onChange={(e) => updateEducation(edu.id, { field: e.target.value })} />
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Start Date" htmlFor={`edu-start-${edu.id}`}>
              <TextInput id={`edu-start-${edu.id}`} value={edu.startDate} onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })} placeholder="YYYY" />
            </Field>
            <Field label="End Date" htmlFor={`edu-end-${edu.id}`}>
              <TextInput id={`edu-end-${edu.id}`} value={edu.endDate} onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })} placeholder="YYYY" />
            </Field>
          </div>
          <Field label="Description" htmlFor={`edu-desc-${edu.id}`} hint="Optional">
            <TextArea id={`edu-desc-${edu.id}`} rows={2} value={edu.description ?? ''} onChange={(e) => updateEducation(edu.id, { description: e.target.value })} />
          </Field>
        </EntryCard>
      ))}
      <AddButton label="Add Education" onClick={addEducation} />
    </SectionShell>
  )
}
