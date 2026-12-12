import { useResumeStore, EMPTY_ARRAY } from '../../store/useResumeStore'
import { Field, TextArea, TextInput, SectionShell, EntryCard, AddButton, IconButton } from '../ui/FormControls'

export function ResearchInterestsForm() {
  const value = useResumeStore((s) => s.data.researchInterests ?? '')
  const setValue = useResumeStore((s) => s.setResearchInterests)

  return (
    <SectionShell description="Optional. A short statement of your research focus areas.">
      <Field label="Research Interests" htmlFor="research-interests">
        <TextArea
          id="research-interests"
          rows={3}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Machine learning for functional genomics; CRISPR therapeutic design..."
        />
      </Field>
    </SectionShell>
  )
}

export function VolunteeringForm() {
  const value = useResumeStore((s) => s.data.volunteering ?? '')
  const setValue = useResumeStore((s) => s.setVolunteering)

  return (
    <SectionShell description="Optional. One line about volunteer work - shown alongside Languages.">
      <Field label="Volunteering" htmlFor="volunteering">
        <TextArea
          id="volunteering"
          rows={2}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Mentor, Code.org - teaching Python to underserved youth (2021–present)"
        />
      </Field>
    </SectionShell>
  )
}

export function ReferencesNoteForm() {
  const value = useResumeStore((s) => s.data.referencesNote ?? '')
  const setValue = useResumeStore((s) => s.setReferencesNote)

  return (
    <SectionShell description="Optional. e.g. 'Available upon request' or a short reference list.">
      <Field label="References" htmlFor="references-note">
        <TextArea id="references-note" rows={2} value={value} onChange={(e) => setValue(e.target.value)} placeholder="Available upon request." />
      </Field>
    </SectionShell>
  )
}

export function PublicationsForm() {
  const publications = useResumeStore((s) => s.data.publications ?? EMPTY_ARRAY)
  const addPublication = useResumeStore((s) => s.addPublication)
  const updatePublication = useResumeStore((s) => s.updatePublication)
  const removePublication = useResumeStore((s) => s.removePublication)
  const reorderPublication = useResumeStore((s) => s.reorderPublication)

  return (
    <SectionShell description="Optional. Journal articles, papers, or preprints.">
      {publications.map((p, i) => (
        <EntryCard
          key={p.id}
          title={p.title || `Publication ${i + 1}`}
          onRemove={() => removePublication(p.id)}
          onMoveUp={() => reorderPublication(i, i - 1)}
          onMoveDown={() => reorderPublication(i, i + 1)}
          canMoveUp={i > 0}
          canMoveDown={i < publications.length - 1}
        >
          <Field label="Authors" htmlFor={`pub-authors-${p.id}`} hint="e.g. Sharma P, Nakamura T, Liu J">
            <TextInput id={`pub-authors-${p.id}`} value={p.authors} onChange={(e) => updatePublication(p.id, { authors: e.target.value })} />
          </Field>
          <Field label="Title" htmlFor={`pub-title-${p.id}`}>
            <TextInput id={`pub-title-${p.id}`} value={p.title} onChange={(e) => updatePublication(p.id, { title: e.target.value })} />
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Journal" htmlFor={`pub-journal-${p.id}`} hint="Optional">
              <TextInput id={`pub-journal-${p.id}`} value={p.journal ?? ''} onChange={(e) => updatePublication(p.id, { journal: e.target.value })} />
            </Field>
            <Field label="Year" htmlFor={`pub-year-${p.id}`} hint="Optional">
              <TextInput id={`pub-year-${p.id}`} value={p.year ?? ''} onChange={(e) => updatePublication(p.id, { year: e.target.value })} />
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Citation" htmlFor={`pub-citation-${p.id}`} hint="e.g. 20(4):512–524">
              <TextInput id={`pub-citation-${p.id}`} value={p.citation ?? ''} onChange={(e) => updatePublication(p.id, { citation: e.target.value })} />
            </Field>
            <Field label="DOI" htmlFor={`pub-doi-${p.id}`} hint="Optional">
              <TextInput id={`pub-doi-${p.id}`} value={p.doi ?? ''} onChange={(e) => updatePublication(p.id, { doi: e.target.value })} />
            </Field>
          </div>
        </EntryCard>
      ))}
      <AddButton label="Add Publication" onClick={addPublication} />
    </SectionShell>
  )
}

export function TalksForm() {
  const talks = useResumeStore((s) => s.data.talks ?? EMPTY_ARRAY)
  const addTalk = useResumeStore((s) => s.addTalk)
  const updateTalk = useResumeStore((s) => s.updateTalk)
  const removeTalk = useResumeStore((s) => s.removeTalk)
  const reorderTalk = useResumeStore((s) => s.reorderTalk)

  return (
    <SectionShell description="Optional. Invited talks, posters, or conference presentations.">
      {talks.map((t, i) => (
        <EntryCard
          key={t.id}
          title={t.title || `Talk ${i + 1}`}
          onRemove={() => removeTalk(t.id)}
          onMoveUp={() => reorderTalk(i, i - 1)}
          onMoveDown={() => reorderTalk(i, i + 1)}
          canMoveUp={i > 0}
          canMoveDown={i < talks.length - 1}
        >
          <Field label="Title" htmlFor={`talk-title-${t.id}`}>
            <TextInput id={`talk-title-${t.id}`} value={t.title} onChange={(e) => updateTalk(t.id, { title: e.target.value })} />
          </Field>
          <Field label="Venue" htmlFor={`talk-venue-${t.id}`} hint="e.g. ASHG, Washington D.C.">
            <TextInput id={`talk-venue-${t.id}`} value={t.venue ?? ''} onChange={(e) => updateTalk(t.id, { venue: e.target.value })} />
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Date" htmlFor={`talk-date-${t.id}`} hint="Optional">
              <TextInput id={`talk-date-${t.id}`} value={t.date ?? ''} onChange={(e) => updateTalk(t.id, { date: e.target.value })} placeholder="Nov 2023" />
            </Field>
            <Field label="Type" htmlFor={`talk-type-${t.id}`} hint="Optional">
              <TextInput id={`talk-type-${t.id}`} value={t.type ?? ''} onChange={(e) => updateTalk(t.id, { type: e.target.value })} placeholder="Invited Talk" />
            </Field>
          </div>
        </EntryCard>
      ))}
      <AddButton label="Add Talk" onClick={addTalk} />
    </SectionShell>
  )
}

export function GrantsForm() {
  const grants = useResumeStore((s) => s.data.grants ?? EMPTY_ARRAY)
  const addGrant = useResumeStore((s) => s.addGrant)
  const updateGrant = useResumeStore((s) => s.updateGrant)
  const removeGrant = useResumeStore((s) => s.removeGrant)
  const reorderGrant = useResumeStore((s) => s.reorderGrant)

  return (
    <SectionShell description="Optional. Research grants and funding awards.">
      {grants.map((g, i) => (
        <EntryCard
          key={g.id}
          title={g.name || `Grant ${i + 1}`}
          onRemove={() => removeGrant(g.id)}
          onMoveUp={() => reorderGrant(i, i - 1)}
          onMoveDown={() => reorderGrant(i, i + 1)}
          canMoveUp={i > 0}
          canMoveDown={i < grants.length - 1}
        >
          <Field label="Grant Name" htmlFor={`grant-name-${g.id}`} hint="e.g. NIH R01 HG011234 · Principal Investigator">
            <TextInput id={`grant-name-${g.id}`} value={g.name} onChange={(e) => updateGrant(g.id, { name: e.target.value })} />
          </Field>
          <Field label="Description" htmlFor={`grant-desc-${g.id}`} hint="Optional">
            <TextArea id={`grant-desc-${g.id}`} rows={2} value={g.description ?? ''} onChange={(e) => updateGrant(g.id, { description: e.target.value })} />
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Period" htmlFor={`grant-period-${g.id}`} hint="Optional">
              <TextInput id={`grant-period-${g.id}`} value={g.period ?? ''} onChange={(e) => updateGrant(g.id, { period: e.target.value })} placeholder="2022 – 2027" />
            </Field>
            <Field label="Amount" htmlFor={`grant-amount-${g.id}`} hint="Optional">
              <TextInput id={`grant-amount-${g.id}`} value={g.amount ?? ''} onChange={(e) => updateGrant(g.id, { amount: e.target.value })} placeholder="$2,400,000" />
            </Field>
          </div>
        </EntryCard>
      ))}
      <AddButton label="Add Grant" onClick={addGrant} />
    </SectionShell>
  )
}

export function TeachingForm() {
  const teaching = useResumeStore((s) => s.data.teaching ?? EMPTY_ARRAY)
  const addTeaching = useResumeStore((s) => s.addTeaching)
  const updateTeaching = useResumeStore((s) => s.updateTeaching)
  const removeTeaching = useResumeStore((s) => s.removeTeaching)
  const reorderTeaching = useResumeStore((s) => s.reorderTeaching)

  return (
    <SectionShell description="Optional. Courses taught, guest lectures, or TA roles.">
      {teaching.map((t, i) => (
        <EntryCard
          key={t.id}
          title={t.course || `Course ${i + 1}`}
          onRemove={() => removeTeaching(t.id)}
          onMoveUp={() => reorderTeaching(i, i - 1)}
          onMoveDown={() => reorderTeaching(i, i + 1)}
          canMoveUp={i > 0}
          canMoveDown={i < teaching.length - 1}
        >
          <Field label="Course" htmlFor={`teach-course-${t.id}`}>
            <TextInput id={`teach-course-${t.id}`} value={t.course} onChange={(e) => updateTeaching(t.id, { course: e.target.value })} />
          </Field>
          <Field label="Institution" htmlFor={`teach-inst-${t.id}`} hint="Optional">
            <TextInput id={`teach-inst-${t.id}`} value={t.institution ?? ''} onChange={(e) => updateTeaching(t.id, { institution: e.target.value })} />
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Role" htmlFor={`teach-role-${t.id}`} hint="Optional">
              <TextInput id={`teach-role-${t.id}`} value={t.role ?? ''} onChange={(e) => updateTeaching(t.id, { role: e.target.value })} placeholder="Instructor of Record" />
            </Field>
            <Field label="Period" htmlFor={`teach-period-${t.id}`} hint="Optional">
              <TextInput id={`teach-period-${t.id}`} value={t.period ?? ''} onChange={(e) => updateTeaching(t.id, { period: e.target.value })} placeholder="2022 – Present" />
            </Field>
          </div>
        </EntryCard>
      ))}
      <AddButton label="Add Course" onClick={addTeaching} />
    </SectionShell>
  )
}

export function ServiceForm() {
  const service = useResumeStore((s) => s.data.service ?? EMPTY_ARRAY)
  const addService = useResumeStore((s) => s.addService)
  const updateService = useResumeStore((s) => s.updateService)
  const removeService = useResumeStore((s) => s.removeService)
  const reorderService = useResumeStore((s) => s.reorderService)

  return (
    <SectionShell description="Optional. Committee work, reviewing, mentoring, outreach.">
      {service.map((s, i) => (
        <div key={s.id} className="flex items-center gap-1.5">
          <TextInput value={s.text} onChange={(e) => updateService(s.id, { text: e.target.value })} placeholder="Peer reviewer: Nature Methods..." className="flex-1" />
          <IconButton label="Move up" onClick={() => reorderService(i, i - 1)} disabled={i === 0} />
          <IconButton label="Move down" onClick={() => reorderService(i, i + 1)} disabled={i === service.length - 1} />
          <IconButton label="Delete" onClick={() => removeService(s.id)} variant="danger" />
        </div>
      ))}
      <AddButton label="Add Service Item" onClick={addService} />
    </SectionShell>
  )
}

export function HonorsForm() {
  const honors = useResumeStore((s) => s.data.honors ?? EMPTY_ARRAY)
  const addHonor = useResumeStore((s) => s.addHonor)
  const updateHonor = useResumeStore((s) => s.updateHonor)
  const removeHonor = useResumeStore((s) => s.removeHonor)
  const reorderHonor = useResumeStore((s) => s.reorderHonor)

  return (
    <SectionShell description="Optional. Awards, honors, fellowships.">
      {honors.map((h, i) => (
        <div key={h.id} className="grid grid-cols-[1fr_90px_auto] gap-1.5 items-center">
          <TextInput value={h.title} onChange={(e) => updateHonor(h.id, { title: e.target.value })} placeholder="Award title" />
          <TextInput value={h.year ?? ''} onChange={(e) => updateHonor(h.id, { year: e.target.value })} placeholder="Year" />
          <div className="flex gap-1">
            <IconButton label="Move up" onClick={() => reorderHonor(i, i - 1)} disabled={i === 0} />
            <IconButton label="Move down" onClick={() => reorderHonor(i, i + 1)} disabled={i === honors.length - 1} />
            <IconButton label="Delete" onClick={() => removeHonor(h.id)} variant="danger" />
          </div>
        </div>
      ))}
      <AddButton label="Add Award" onClick={addHonor} />
    </SectionShell>
  )
}
