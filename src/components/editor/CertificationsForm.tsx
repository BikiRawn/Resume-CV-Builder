import { useResumeStore, EMPTY_ARRAY } from '../../store/useResumeStore'
import { TextInput, SectionShell, EntryCard, AddButton } from '../ui/FormControls'
import { RichTextField } from '../ui/RichText'

export function CertificationsForm() {
  const certifications = useResumeStore((s) => s.data.certifications ?? EMPTY_ARRAY)
  const certificationColumns = useResumeStore((s) => s.data.certificationColumns ?? 2)
  const setCertificationColumns = useResumeStore((s) => s.setCertificationColumns)
  const addCertification = useResumeStore((s) => s.addCertification)
  const updateCertification = useResumeStore((s) => s.updateCertification)
  const removeCertification = useResumeStore((s) => s.removeCertification)
  const reorderCertification = useResumeStore((s) => s.reorderCertification)

  return (
    <SectionShell title="" description="Optional. Courses, licenses, or training.">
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
        <EntryCard
          key={c.id}
          title={`Certificate ${i + 1}`}
          onRemove={() => removeCertification(c.id)}
          onMoveUp={() => reorderCertification(i, i - 1)}
          onMoveDown={() => reorderCertification(i, i + 1)}
          canMoveUp={i > 0}
          canMoveDown={i < certifications.length - 1}
        >
          <RichTextField
            value={c.description ?? ''}
            onChange={(value) => updateCertification(c.id, { description: value })}
            placeholder="Description"
          />
          <RichTextField
            value={c.name}
            onChange={(value) => updateCertification(c.id, { name: value })}
            placeholder="Certificate name"
            defaultBold
          />
          <div className="grid grid-cols-[1fr_120px] gap-1.5">
            <TextInput value={c.issuer ?? ''} onChange={(e) => updateCertification(c.id, { issuer: e.target.value })} placeholder="Issuer" />
            <TextInput value={c.year ?? ''} onChange={(e) => updateCertification(c.id, { year: e.target.value })} placeholder="Year" />
          </div>
        </EntryCard>
      ))}
      <AddButton label="Add Certificate" onClick={addCertification} />
    </SectionShell>
  )
}
