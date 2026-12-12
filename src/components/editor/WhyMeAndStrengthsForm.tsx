import { useResumeStore } from '../../store/useResumeStore'
import { Field, TextArea, TextInput, SectionShell, IconButton, AddButton } from '../ui/FormControls'

export function WhyMeForm() {
  const whyMe = useResumeStore((s) => s.data.whyMe ?? '')
  const setWhyMe = useResumeStore((s) => s.setWhyMe)

  return (
    <SectionShell title="" description="A short closing pitch. Leave empty to omit this section.">
      <Field label="Note" htmlFor="whyme">
        <TextArea
          id="whyme"
          rows={4}
          value={whyMe}
          onChange={(e) => setWhyMe(e.target.value)}
          placeholder="Highlight your strengths, experience, and the value you bring..."
        />
      </Field>
    </SectionShell>
  )
}

export function StrengthsForm() {
  const strengths = useResumeStore((s) => s.data.strengths)
  const setStrengths = useResumeStore((s) => s.setStrengths)

  const update = (i: number, v: string) => {
    const next = [...strengths]
    next[i] = v
    setStrengths(next)
  }
  const remove = (i: number) => setStrengths(strengths.filter((_, idx) => idx !== i))
  const add = () => setStrengths([...strengths, ''])
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir
    if (j < 0 || j >= strengths.length) return
    const next = [...strengths]
    ;[next[i], next[j]] = [next[j], next[i]]
    setStrengths(next)
  }

  return (
    <SectionShell title="" description="Short keyword phrases, e.g. 'Team Leadership'. Leave empty to omit this section.">
      {strengths.map((s, i) => (
        <div key={i} className="flex items-center gap-1.5">
          <TextInput value={s} onChange={(e) => update(i, e.target.value)} placeholder="e.g. Client Relationship Management" />
          <IconButton label="Move up" onClick={() => move(i, -1)} disabled={i === 0} />
          <IconButton label="Move down" onClick={() => move(i, 1)} disabled={i === strengths.length - 1} />
          <IconButton label="Delete" onClick={() => remove(i)} variant="danger" />
        </div>
      ))}
      <AddButton label="Add Strength" onClick={add} />
    </SectionShell>
  )
}
