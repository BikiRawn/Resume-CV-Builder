import { useResumeStore } from '../../store/useResumeStore'
import { Field, TextInput, SectionShell } from '../ui/FormControls'

export function AdditionalInfoForm() {
  const additionalInfo = useResumeStore((s) => s.data.additionalInfo)
  const data = useResumeStore((s) => s.data)
  const loadData = useResumeStore((s) => s.loadData)

  const update = (patch: Partial<NonNullable<typeof additionalInfo>>) => {
    loadData({ ...data, additionalInfo: { ...additionalInfo, ...patch } })
  }

  return (
    <SectionShell title="" description="Optional. Shown in the CV template footer.">
      <label className="flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-400">
        <input
          type="checkbox"
          checked={!!additionalInfo?.openToRelocate}
          onChange={(e) => update({ openToRelocate: e.target.checked })}
          className="rounded border-gray-300 dark:border-gray-600 dark:bg-gray-800"
        />
        Open to relocate
      </label>
      <Field label="Notice Period" htmlFor="notice-period" hint="Optional">
        <TextInput
          id="notice-period"
          value={additionalInfo?.noticePeriod ?? ''}
          onChange={(e) => update({ noticePeriod: e.target.value })}
          placeholder="30 Days"
        />
      </Field>
    </SectionShell>
  )
}
