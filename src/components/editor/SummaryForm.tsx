import { useResumeStore } from '../../store/useResumeStore'
import { Field, TextArea, TextInput, SectionShell } from '../ui/FormControls'

export function SummaryForm({ showLayoutControls = false }: { showLayoutControls?: boolean }) {
  const summary = useResumeStore((s) => s.data.summary ?? '')
  const setSummary = useResumeStore((s) => s.setSummary)
  const layout = useResumeStore((s) => s.preferredResumeSummaryLayout)
  const setLayout = useResumeStore((s) => s.setPreferredResumeSummaryLayout)

  return (
    <SectionShell title="" description="A brief overview of your background. Leave empty to omit this section.">
      <Field label="Summary" htmlFor="summary">
        <TextArea
          id="summary"
          rows={5}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Results-driven professional with X years of experience in..."
        />
      </Field>
      {showLayoutControls && (
        <div className="flex flex-col gap-2 rounded-md border border-gray-200 p-2.5 dark:border-gray-700">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-300">Summary Layout</span>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Width (ch)" htmlFor="summary-width">
              <TextInput
                id="summary-width"
                type="number"
                min={10}
                max={120}
                step={1}
                value={layout.width}
                onChange={(event) => setLayout({ width: Number(event.target.value) })}
                aria-label="Summary width in characters"
                className="text-xs"
              />
            </Field>
            <Field label="Line height" htmlFor="summary-line-height">
              <TextInput
                id="summary-line-height"
                type="number"
                min={1}
                max={3}
                step={0.1}
                value={layout.lineHeight}
                onChange={(event) => setLayout({ lineHeight: Number(event.target.value) })}
                aria-label="Summary line height"
                className="text-xs"
              />
            </Field>
          </div>
          <Field label="Text alignment" htmlFor="summary-text-align">
            <select
              id="summary-text-align"
              value={layout.textAlign}
              onChange={(event) => {
                const textAlign = event.target.value
                if (textAlign === 'left' || textAlign === 'center' || textAlign === 'right' || textAlign === 'justify') {
                  setLayout({ textAlign })
                }
              }}
              className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
              <option value="justify">Justify</option>
            </select>
          </Field>
        </div>
      )}
    </SectionShell>
  )
}
