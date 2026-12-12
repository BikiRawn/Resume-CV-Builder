import { useResumeStore, EMPTY_ARRAY } from '../../store/useResumeStore'
import { Field, TextInput, TextArea, SectionShell, EntryCard, AddButton } from '../ui/FormControls'

export function ProjectsForm() {
  const projects = useResumeStore((s) => s.data.projects ?? EMPTY_ARRAY)
  const addProject = useResumeStore((s) => s.addProject)
  const updateProject = useResumeStore((s) => s.updateProject)
  const removeProject = useResumeStore((s) => s.removeProject)
  const reorderProject = useResumeStore((s) => s.reorderProject)

  return (
    <SectionShell title="" description="Optional. Showcase notable work.">
      {projects.map((p, i) => (
        <EntryCard
          key={p.id}
          title={p.name || `Project ${i + 1}`}
          onRemove={() => removeProject(p.id)}
          onMoveUp={() => reorderProject(i, i - 1)}
          onMoveDown={() => reorderProject(i, i + 1)}
          canMoveUp={i > 0}
          canMoveDown={i < projects.length - 1}
        >
          <Field label="Project Name" htmlFor={`proj-name-${p.id}`}>
            <TextInput id={`proj-name-${p.id}`} value={p.name} onChange={(e) => updateProject(p.id, { name: e.target.value })} />
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Start Year" htmlFor={`proj-start-${p.id}`}>
              <TextInput id={`proj-start-${p.id}`} value={p.startDate ?? ''} onChange={(e) => updateProject(p.id, { startDate: e.target.value })} placeholder="2025" />
            </Field>
            <Field label="End Year" htmlFor={`proj-end-${p.id}`}>
              <TextInput
                id={`proj-end-${p.id}`}
                value={p.endDate ?? ''}
                onChange={(e) => updateProject(p.id, { endDate: e.target.value })}
                placeholder="2004"
                disabled={p.current}
              />
            </Field>
          </div>
          <label className="flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-400">
            <input
              type="checkbox"
              checked={!!p.current}
              onChange={(e) => updateProject(p.id, { current: e.target.checked })}
              className="rounded border-gray-300 dark:border-gray-600 dark:bg-gray-800"
            />
            Ongoing project
          </label>
          <Field label="Description" htmlFor={`proj-desc-${p.id}`} hint="Optional">
            <TextArea id={`proj-desc-${p.id}`} rows={2} value={p.description ?? ''} onChange={(e) => updateProject(p.id, { description: e.target.value })} />
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Technologies" htmlFor={`proj-tech-${p.id}`} hint="Optional">
              <TextInput id={`proj-tech-${p.id}`} value={p.technologies ?? ''} onChange={(e) => updateProject(p.id, { technologies: e.target.value })} />
            </Field>
            <Field label="URL" htmlFor={`proj-url-${p.id}`} hint="Optional">
              <TextInput id={`proj-url-${p.id}`} value={p.url ?? ''} onChange={(e) => updateProject(p.id, { url: e.target.value })} />
            </Field>
          </div>
        </EntryCard>
      ))}
      <AddButton label="Add Project" onClick={addProject} />
    </SectionShell>
  )
}
