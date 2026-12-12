import { useResumeStore, EMPTY_ARRAY } from '../../store/useResumeStore'
import { TextInput, SectionShell, IconButton, AddButton } from '../ui/FormControls'

export function AchievementsForm() {
  const achievements = useResumeStore((s) => s.data.achievements ?? EMPTY_ARRAY)
  const addAchievement = useResumeStore((s) => s.addAchievement)
  const updateAchievement = useResumeStore((s) => s.updateAchievement)
  const removeAchievement = useResumeStore((s) => s.removeAchievement)
  const reorderAchievement = useResumeStore((s) => s.reorderAchievement)

  return (
    <SectionShell title="" description="Optional. Notable accomplishments or recognitions.">
      {achievements.map((a, i) => (
        <div key={a.id} className="flex items-center gap-1.5">
          <TextInput value={a.text} onChange={(e) => updateAchievement(a.id, { text: e.target.value })} placeholder="Increased X by Y%..." className="flex-1" />
          <IconButton label="Move up" onClick={() => reorderAchievement(i, i - 1)} disabled={i === 0} />
          <IconButton label="Move down" onClick={() => reorderAchievement(i, i + 1)} disabled={i === achievements.length - 1} />
          <IconButton label="Delete" onClick={() => removeAchievement(a.id)} variant="danger" />
        </div>
      ))}
      <AddButton label="Add Achievement" onClick={addAchievement} />
    </SectionShell>
  )
}
