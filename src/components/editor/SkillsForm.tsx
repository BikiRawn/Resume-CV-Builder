import { useResumeStore } from '../../store/useResumeStore'
import { TextInput, SectionShell, IconButton, AddButton } from '../ui/FormControls'

export function SkillsForm() {
  const skills = useResumeStore((s) => s.data.skills)
  const template = useResumeStore((s) => s.template)
  const addSkill = useResumeStore((s) => s.addSkill)
  const updateSkill = useResumeStore((s) => s.updateSkill)
  const removeSkill = useResumeStore((s) => s.removeSkill)
  const reorderSkill = useResumeStore((s) => s.reorderSkill)

  const hasCategories = template === 'resume' && skills.some((s) => s.category?.trim())

  return (
    <SectionShell
      description={
        template === 'resume'
          ? "Add skills with an optional proficiency level, or group them under a Category (e.g. \"Languages\") to show them as labeled rows instead of bars. Leave empty to omit this section."
          : 'Add technical or soft skills, with an optional proficiency level. Leave empty to omit this section.'
      }
    >
      {skills.map((skill, i) => (
        <div key={skill.id} className="flex flex-col gap-1.5">
          <div className="flex items-center gap-1.5">
            <TextInput
              value={skill.name}
              onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
              placeholder="e.g. Microsoft Excel"
              className="flex-1"
            />
            {template === 'cv' && (
              <>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={skill.level ?? 70}
                  onChange={(e) => updateSkill(skill.id, { level: Number(e.target.value) })}
                  className="w-20"
                  aria-label={`Proficiency for ${skill.name || 'skill'}`}
                />
                <span className="w-9 text-right text-[11px] text-gray-500 tabular-nums dark:text-gray-400">{skill.level ?? 70}%</span>
              </>
            )}
            <IconButton label="Move up" onClick={() => reorderSkill(i, i - 1)} disabled={i === 0} />
            <IconButton label="Move down" onClick={() => reorderSkill(i, i + 1)} disabled={i === skills.length - 1} />
            <IconButton label="Delete" onClick={() => removeSkill(skill.id)} variant="danger" />
          </div>
          {template === 'resume' && (
            <div className="flex items-center gap-1.5 pl-0">
              <TextInput
                value={skill.category ?? ''}
                onChange={(e) => updateSkill(skill.id, { category: e.target.value })}
                placeholder="Category, e.g. Languages (optional)"
                className="flex-1"
              />
              {!hasCategories && (
                <>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={skill.level ?? 70}
                    onChange={(e) => updateSkill(skill.id, { level: Number(e.target.value) })}
                    className="w-20"
                    aria-label={`Proficiency for ${skill.name || 'skill'}`}
                  />
                  <span className="w-9 text-right text-[11px] text-gray-500 tabular-nums dark:text-gray-400">{skill.level ?? 70}%</span>
                </>
              )}
            </div>
          )}
        </div>
      ))}
      <AddButton label="Add Skill" onClick={addSkill} />
    </SectionShell>
  )
}
