import { useResumeStore, EMPTY_ARRAY } from '../../store/useResumeStore'
import { TextInput, SectionShell, IconButton, AddButton } from '../ui/FormControls'

export function LanguagesForm() {
  const languages = useResumeStore((s) => s.data.languages ?? EMPTY_ARRAY)
  const languageLayout = useResumeStore((s) => s.data.languageLayout ?? 'row')
  const setLanguageLayout = useResumeStore((s) => s.setLanguageLayout)
  const addLanguage = useResumeStore((s) => s.addLanguage)
  const updateLanguage = useResumeStore((s) => s.updateLanguage)
  const removeLanguage = useResumeStore((s) => s.removeLanguage)
  const reorderLanguage = useResumeStore((s) => s.reorderLanguage)

  return (
    <SectionShell title="" description="Optional.">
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
          <TextInput value={l.level ?? ''} onChange={(e) => updateLanguage(l.id, { level: e.target.value })} placeholder="Fluent / Native / ..." />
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
