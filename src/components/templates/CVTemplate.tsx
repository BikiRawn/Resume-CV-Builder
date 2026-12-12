import { useMemo } from 'react'
import type { ReactNode } from 'react'
import type { ResumeData } from '../../data/types'
import { A4Page } from '../preview/A4Page'
import { useMeasuredHeights, packIntoPages, type FlowBlock } from '../preview/pagination'
import { MM_TO_PX, PAGE_H_MM, PAGE_W_MM } from '../preview/constants'
import { RichTextContent, RichTextLink, toExternalUrl } from '../ui/RichText'
import {
  PhoneIcon, EmailIcon, LocationIcon, LinkedInIcon, WebIcon, BriefcaseIcon, SummaryIcon,
  TargetIcon, TrophyIcon, GradCapIcon, CertIcon, MonitorIcon, GlobeIcon, CheckCircleIcon,
  BookIcon, MicIcon, LandmarkIcon, ChalkboardIcon, UsersIcon, AwardIcon, UserCheckIcon,
} from './icons'

const NAVY = '#0d1b4b'
const BLUE = '#1a56c4'

const PAD_X = 48
const PAD_TOP = 32
const PAD_BOTTOM = 30
const CONTINUATION_HEADER_H = 40
const BLOCK_GAP = 16

const CONTENT_WIDTH_PX = PAGE_W_MM * MM_TO_PX - PAD_X * 2
const TOTAL_CONTENT_HEIGHT_PX = PAGE_H_MM * MM_TO_PX - PAD_TOP - PAD_BOTTOM

function SectionHeader({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
      <div
        style={{
          width: 36, height: 36, borderRadius: '50%', backgroundColor: NAVY,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'white',
        }}
      >
        {icon}
      </div>
      <span style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.08em', color: NAVY, textTransform: 'uppercase' }}>
        {title}
      </span>
      <div style={{ flex: 1, height: 2, backgroundColor: NAVY, marginLeft: 4 }} />
    </div>
  )
}

function HeaderBlock({ data }: { data: ResumeData }) {
  const { personal } = data
  const contactItems = [
    personal.phone && { icon: <PhoneIcon />, text: personal.phone },
    personal.email && { icon: <EmailIcon />, text: personal.email },
    personal.location && { icon: <LocationIcon />, text: personal.location },
    personal.linkedin && { icon: <LinkedInIcon />, text: personal.linkedin },
    personal.website && { icon: <WebIcon />, text: personal.website },
    personal.googleScholar && { icon: <BookIcon size={14} />, text: personal.googleScholar },
    personal.orcid && { icon: <UserCheckIcon size={14} />, text: `ORCID ${personal.orcid}` },
  ].filter(Boolean) as { icon: ReactNode; text: string }[]

  return (
    <div>
      <h1 style={{ fontSize: 42, fontWeight: 900, color: NAVY, margin: 0, lineHeight: 1.1, letterSpacing: '-0.01em', overflowWrap: 'anywhere' }}>
        {personal.name || 'Your Name'}
      </h1>
      {personal.title && (
        <p style={{ fontSize: 13, fontWeight: 600, color: BLUE, letterSpacing: '0.18em', margin: '4px 0 0', textTransform: 'uppercase' }}>
          {personal.title}
        </p>
      )}
      {personal.institution && (
        <p style={{ fontSize: 12, fontStyle: 'italic', color: '#555', margin: '2px 0 0' }}>{personal.institution}</p>
      )}
      {contactItems.length > 0 && (
        <div
          style={{
            display: 'flex', flexWrap: 'wrap', gap: '6px 0', borderTop: `2px solid ${NAVY}`,
            borderBottom: '1px solid #dde3f0', padding: '10px 0', marginTop: 16,
          }}
        >
          {contactItems.map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              {i > 0 && <span style={{ color: '#aaa', margin: '0 12px', fontSize: 12 }}>|</span>}
              <span style={{ color: NAVY }}>{item.icon}</span>
              {item.text === personal.linkedin ? (
                <RichTextLink value={personal.linkedin} href={toExternalUrl(personal.linkedin)} style={{ fontSize: 11.5, color: '#111827', overflowWrap: 'anywhere' }} />
              ) : item.text === personal.website ? (
                <RichTextLink value={personal.website} href={toExternalUrl(personal.website)} style={{ fontSize: 11.5, color: '#111827', overflowWrap: 'anywhere' }} />
              ) : item.text === personal.email ? (
                <a
                  href={`mailto:${item.text}`}
                  style={{ fontSize: 11.5, color: '#111827', overflowWrap: 'anywhere', textDecoration: 'none' }}
                >
                  {item.text}
                </a>
              ) : (
                <span style={{ fontSize: 11.5, color: '#333', overflowWrap: 'anywhere' }}>{item.text}</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function ContinuationHeader({ name, text, showLine }: { name: string; text: string; showLine: boolean }) {
  return (
    <div style={{ height: CONTINUATION_HEADER_H, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: showLine ? `2px solid ${NAVY}` : 'none', marginBottom: 20 }}>
      <span style={{ fontSize: 13, fontWeight: 800, color: NAVY, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{name || 'Your Name'}</span>
      <span style={{ fontSize: 11, color: '#888', fontStyle: 'italic' }}>{text || ''}</span>
    </div>
  )
}

function ExperienceBlockEntry({ job, withDivider, heading }: { job: ResumeData['experience'][number]; withDivider: boolean; heading?: boolean }) {
  return (
    <div>
      {heading && <SectionHeader icon={<BriefcaseIcon />} title="Professional Experience" />}
      <div style={{ marginBottom: withDivider ? 16 : 0, paddingBottom: withDivider ? 16 : 0, borderBottom: withDivider ? '1px dashed #ccc' : 'none' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 2, gap: 12 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: NAVY }}>{job.position || 'Designation'}</span>
          <span style={{ fontSize: 12, color: BLUE, fontWeight: 500, whiteSpace: 'nowrap' }}>
            {job.startDate} – {job.current ? 'Present' : job.endDate}
          </span>
        </div>
        <p style={{ fontSize: 12, color: BLUE, fontStyle: 'italic', margin: '0 0 8px' }}>
          {[job.company, job.location].filter(Boolean).join(', ')}
        </p>
        {job.description && <p style={{ fontSize: 12, color: '#333', lineHeight: 1.6, margin: '0 0 6px' }}>{job.description}</p>}
        {job.highlights.filter((h) => h.trim()).length > 0 && (
          <ul style={{ margin: 0, paddingLeft: 16, listStyle: 'disc' }}>
            {job.highlights.filter((h) => h.trim()).map((b, j) => (
              <li key={j} style={{ fontSize: 12, color: '#333', lineHeight: 1.6, marginBottom: 2, overflowWrap: 'anywhere' }}>{b}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

function GridSection({ icon, title, columns, children }: { icon: ReactNode; title: string; columns: number; children: ReactNode }) {
  return (
    <div>
      <SectionHeader icon={icon} title={title} />
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: '4px 0' }}>{children}</div>
    </div>
  )
}

/** Same heading-on-first-entry pattern as ExperienceBlockEntry, generalized
 * for the other multi-entry academic sections (Publications, Talks, Grants,
 * Teaching, Honors) so a long list paginates entry-by-entry instead of
 * jumping as one all-or-nothing block. */
function buildEntryBlocks<T>(
  keyPrefix: string,
  icon: ReactNode,
  title: string,
  items: T[],
  renderEntry: (item: T, index: number) => ReactNode,
): FlowBlock[] {
  return items.map((item, i) => ({
    key: `${keyPrefix}-${i}`,
    node: (
      <div>
        {i === 0 && <SectionHeader icon={icon} title={title} />}
        <div
          style={{
            marginBottom: i < items.length - 1 ? 16 : 0,
            paddingBottom: i < items.length - 1 ? 16 : 0,
            borderBottom: i < items.length - 1 ? '1px dashed #ccc' : 'none',
          }}
        >
          {renderEntry(item, i)}
        </div>
      </div>
    ),
  }))
}

function buildBlocks(data: ResumeData): FlowBlock[] {
  const blocks: FlowBlock[] = [{ key: 'header', node: <HeaderBlock data={data} /> }]

  if (data.summary) {
    blocks.push({
      key: 'summary',
      node: (
        <div>
          <SectionHeader icon={<SummaryIcon />} title="Professional Summary" />
          <p style={{ fontSize: 12.5, color: '#333', lineHeight: 1.65, margin: 0, overflowWrap: 'anywhere' }}>{data.summary}</p>
        </div>
      ),
    })
  }

  if (data.researchInterests) {
    blocks.push({
      key: 'research-interests',
      node: (
        <div>
          <SectionHeader icon={<BookIcon />} title="Research Interests" />
          <p style={{ fontSize: 12.5, fontStyle: 'italic', color: '#333', lineHeight: 1.65, margin: 0, overflowWrap: 'anywhere' }}>
            {data.researchInterests}
          </p>
        </div>
      ),
    })
  }

  if (data.strengths.length > 0) {
    blocks.push({
      key: 'competencies',
      node: (
        <GridSection icon={<TargetIcon />} title="Core Competencies" columns={2}>
          {data.strengths.map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 0' }}>
              <CheckCircleIcon size={13} />
              <span style={{ fontSize: 11.5, color: '#333' }}>{s}</span>
            </div>
          ))}
        </GridSection>
      ),
    })
  }

  if (data.experience.length > 0) {
    data.experience.forEach((job, i) => {
      blocks.push({
        key: `exp-${job.id}`,
        node: (
          <ExperienceBlockEntry
            job={job}
            heading={i === 0}
            withDivider={i < data.experience.length - 1}
          />
        ),
      })
    })
  }

  if (data.achievements && data.achievements.length > 0) {
    blocks.push({
      key: 'achievements',
      node: (
        <GridSection icon={<TrophyIcon />} title="Key Achievements" columns={2}>
          {data.achievements!.map((a, i) => (
            <div key={i} style={{ display: 'flex', gap: 6, alignItems: 'flex-start', padding: '4px 0' }}>
              <CheckCircleIcon size={13} />
              <span style={{ fontSize: 11.5, color: '#333', lineHeight: 1.55, overflowWrap: 'anywhere' }}>{a.text}</span>
            </div>
          ))}
        </GridSection>
      ),
    })
  }

  if (data.education.length > 0) {
    blocks.push({
      key: 'education',
      node: (
        <div>
          <SectionHeader icon={<GradCapIcon />} title="Education" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '12px 20px' }}>
            {data.education.map((edu) => (
              <div key={edu.id}>
                <p style={{ fontSize: 12.5, fontWeight: 700, color: NAVY, margin: '0 0 2px' }}>{edu.degree || 'Degree Name'}</p>
                <p style={{ fontSize: 12, color: BLUE, fontStyle: 'italic', margin: '0 0 2px', overflowWrap: 'anywhere' }}>
                  {edu.institution}{edu.field ? `, ${edu.field}` : ''}
                </p>
                <p style={{ fontSize: 11.5, color: '#555', margin: 0 }}>{edu.startDate} – {edu.endDate}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    })
  }

  if (data.publications && data.publications.length > 0) {
    blocks.push(
      ...buildEntryBlocks('pub', <BookIcon />, 'Selected Publications', data.publications, (p, i) => (
        <div style={{ display: 'flex', gap: 8 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#888', flexShrink: 0 }}>{i + 1}.</span>
          <div>
            <span style={{ fontSize: 12, color: '#333', lineHeight: 1.6, overflowWrap: 'anywhere' }}>
              <strong>{p.authors}</strong>. "{p.title}."
              {p.journal && <> <span style={{ fontStyle: 'italic' }}>{p.journal}</span></>}
              {p.citation && <> {p.citation}</>}
              {p.year && <>, {p.year}</>}.
            </span>
            {p.doi && <p style={{ fontSize: 10.5, color: BLUE, margin: '2px 0 0' }}>doi:{p.doi}</p>}
          </div>
        </div>
      )),
    )
  }

  if (data.talks && data.talks.length > 0) {
    blocks.push(
      ...buildEntryBlocks('talk', <MicIcon />, 'Conference Presentations', data.talks, (t) => (
        <p style={{ fontSize: 12, color: '#333', lineHeight: 1.6, margin: 0, overflowWrap: 'anywhere' }}>
          "{t.title}."
          {t.venue && <> <span style={{ fontStyle: 'italic', color: BLUE }}>{t.venue}</span></>}
          {t.date && <> · {t.date}</>}
          {t.type && (
            <span
              style={{
                marginLeft: 6, fontSize: 10, fontWeight: 700, textTransform: 'uppercase', color: BLUE,
                background: '#eef3fc', padding: '1px 6px', borderRadius: 3,
              }}
            >
              {t.type}
            </span>
          )}
        </p>
      )),
    )
  }

  if (data.grants && data.grants.length > 0) {
    blocks.push(
      ...buildEntryBlocks('grant', <LandmarkIcon />, 'Grants & Funding', data.grants, (g) => (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: NAVY }}>{g.name}</span>
            {g.period && <span style={{ fontSize: 12, color: BLUE, whiteSpace: 'nowrap' }}>{g.period}</span>}
          </div>
          {g.description && <p style={{ fontSize: 12, fontStyle: 'italic', color: '#333', margin: '2px 0 0' }}>{g.description}</p>}
          {g.amount && <p style={{ fontSize: 11.5, color: '#555', margin: '2px 0 0' }}>{g.amount}</p>}
        </div>
      )),
    )
  }

  if (data.teaching && data.teaching.length > 0) {
    blocks.push(
      ...buildEntryBlocks('teach', <ChalkboardIcon />, 'Teaching Experience', data.teaching, (t) => (
        <div>
          <p style={{ fontSize: 13, fontWeight: 700, color: NAVY, margin: 0 }}>{t.course}</p>
          <p style={{ fontSize: 11.5, color: '#555', fontStyle: 'italic', margin: '2px 0 0' }}>
            {[t.institution, t.role, t.period].filter(Boolean).join(' · ')}
          </p>
        </div>
      )),
    )
  }

  if (data.certifications && data.certifications.length > 0) {
    blocks.push({
      key: 'certifications',
      node: (
        <div>
          <SectionHeader icon={<CertIcon />} title="Certifications & Training" />
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${data.certificationColumns ?? 2}, minmax(0, 1fr))`, gap: 10 }}>
            {data.certifications!.map((c) => (
              <div key={c.id} style={{ fontSize: 11.5, color: '#333', overflowWrap: 'anywhere' }}>
                <div style={{ whiteSpace: 'pre-wrap' }}>
                  <RichTextContent value={c.name} defaultBold />
                  {[c.issuer, c.year && `(${c.year})`].filter(Boolean).length > 0 && (
                    <> - {[c.issuer, c.year && `(${c.year})`].filter(Boolean).join(' - ')}</>
                  )}
                </div>
                {c.description && (
                  <div style={{ marginTop: 2 }}>
                    <RichTextContent value={c.description} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ),
    })
  }

  if (data.skills.length > 0) {
    blocks.push({
      key: 'skills',
      node: (
        <div>
          <SectionHeader icon={<MonitorIcon />} title="Technical Skills" />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 24px' }}>
            {data.skills.map((s) => (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <CheckCircleIcon size={13} />
                <span style={{ fontSize: 12, color: '#333' }}>{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    })
  }

  if (data.projects && data.projects.length > 0) {
    blocks.push({
      key: 'projects',
      node: (
        <div>
          <SectionHeader icon={<BriefcaseIcon />} title="Projects" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '10px 20px' }}>
            {data.projects!.map((p) => (
              <div key={p.id}>
                <p style={{ fontSize: 12.5, fontWeight: 700, color: NAVY, margin: '0 0 2px' }}>{p.name}</p>
                {p.description && <p style={{ fontSize: 11.5, color: '#333', margin: '0 0 2px', lineHeight: 1.5 }}>{p.description}</p>}
                {p.technologies && <p style={{ fontSize: 11, color: BLUE, margin: 0 }}>{p.technologies}</p>}
              </div>
            ))}
          </div>
        </div>
      ),
    })
  }

  if (data.languages && data.languages.length > 0) {
    blocks.push({
      key: 'languages',
      node: (
        <div>
          <SectionHeader icon={<GlobeIcon />} title="Languages" />
          <div style={{
            display: 'flex',
            flexDirection: data.languageLayout === 'column' ? 'column' : 'row',
            alignItems: data.languageLayout === 'column' ? 'flex-start' : 'center',
            gap: data.languageLayout === 'column' ? 5 : 0,
            flexWrap: data.languageLayout === 'column' ? 'nowrap' : 'wrap',
          }}>
            {data.languages!.map((l, i) => (
              <div key={l.id} style={{ display: 'flex', alignItems: 'center' }}>
                {i > 0 && data.languageLayout !== 'column' && <span style={{ color: '#aaa', margin: '0 16px', fontSize: 12 }}>|</span>}
                <span style={{ fontSize: 12.5, color: '#333' }}>
                  <strong>{l.name}</strong>
                  {l.level && <> — <span style={{ color: '#555' }}>{l.level}</span></>}
                </span>
              </div>
            ))}
          </div>
        </div>
      ),
    })
  }

  if (data.service && data.service.length > 0) {
    blocks.push({
      key: 'service',
      node: (
        <div>
          <SectionHeader icon={<UsersIcon />} title="Service & Outreach" />
          <ul style={{ margin: 0, paddingLeft: 16, listStyle: 'disc', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {data.service!.map((s) => (
              <li key={s.id} style={{ fontSize: 12, color: '#333', lineHeight: 1.55, overflowWrap: 'anywhere' }}>{s.text}</li>
            ))}
          </ul>
        </div>
      ),
    })
  }

  if (data.honors && data.honors.length > 0) {
    blocks.push(
      ...buildEntryBlocks('honor', <AwardIcon />, 'Awards & Honors', data.honors, (h) => (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
          <span style={{ fontSize: 12.5, color: '#333' }}>{h.title}</span>
          {h.year && <span style={{ fontSize: 12, color: BLUE, whiteSpace: 'nowrap' }}>{h.year}</span>}
        </div>
      )),
    )
  }

  if (data.referencesNote) {
    blocks.push({
      key: 'references',
      node: (
        <div>
          <SectionHeader icon={<UserCheckIcon />} title="References" />
          <p style={{ fontSize: 12.5, fontStyle: 'italic', color: '#555', margin: 0, overflowWrap: 'anywhere' }}>{data.referencesNote}</p>
        </div>
      ),
    })
  }

  if (data.whyMe) {
    blocks.push({
      key: 'whyme',
      node: (
        <div>
          <SectionHeader icon={<TargetIcon />} title="Why I Am the Right Choice?" />
          <p style={{ fontSize: 12, color: '#333', lineHeight: 1.6, margin: 0, overflowWrap: 'anywhere' }}>{data.whyMe}</p>
        </div>
      ),
    })
  }

  const footerItems = [
    data.personal.linkedin && { icon: <LinkedInIcon />, text: data.personal.linkedin },
    data.personal.website && { icon: <WebIcon />, text: `Portfolio: ${data.personal.website}` },
    data.additionalInfo?.openToRelocate && { icon: <LocationIcon />, text: 'Open to Relocate' },
    data.additionalInfo?.noticePeriod && { icon: <BriefcaseIcon />, text: `Notice Period: ${data.additionalInfo.noticePeriod}` },
  ].filter(Boolean) as { icon: ReactNode; text: string }[]

  if (footerItems.length > 0) {
    blocks.push({
      key: 'footer',
      node: (
        <div style={{ borderTop: `2px solid ${NAVY}`, paddingTop: 12, display: 'flex', flexWrap: 'wrap', gap: '6px 0' }}>
          {footerItems.map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              {i > 0 && <span style={{ color: '#aaa', margin: '0 16px', fontSize: 12 }}>|</span>}
              <span style={{ color: NAVY }}>{item.icon}</span>
              <span style={{ fontSize: 11.5, color: '#333', overflowWrap: 'anywhere' }}>{item.text}</span>
            </div>
          ))}
        </div>
      ),
    })
  }

  return blocks
}

export function useCVPages(data: ResumeData, showContinuationHeader = true, continuationName = '', continuationText = 'continued', showContinuationLine = true): { pages: ReactNode[]; measurer: ReactNode } {
  const blocks = useMemo(() => buildBlocks(data), [data])
  const { heights, measurer, ready } = useMeasuredHeights(blocks, CONTENT_WIDTH_PX, [data])

  const pages = useMemo(() => {
    if (!ready) {
      return [
        <A4Page key="p0">
          <div style={{ padding: `${PAD_TOP}px ${PAD_X}px ${PAD_BOTTOM}px` }}>{blocks.map((b) => (
            <div key={b.key} style={{ marginBottom: BLOCK_GAP }}>{b.node}</div>
          ))}</div>
        </A4Page>,
      ]
    }

    const headerHeight = heights[0]
    const flowHeights = heights.slice(1).map((h, i) => h + (i < heights.length - 2 ? BLOCK_GAP : 0))
    const flowBlocks = blocks.slice(1)

    const firstBudget = TOTAL_CONTENT_HEIGHT_PX - headerHeight - BLOCK_GAP
    const restBudget = showContinuationHeader ? TOTAL_CONTENT_HEIGHT_PX - CONTINUATION_HEADER_H : TOTAL_CONTENT_HEIGHT_PX

    const grouped = packIntoPages(flowHeights, (pageIdx) => (pageIdx === 0 ? firstBudget : restBudget))

    return grouped.map((indices, pageIdx) => (
      <A4Page key={pageIdx}>
        <div style={{ padding: `${PAD_TOP}px ${PAD_X}px ${PAD_BOTTOM}px`, height: '100%', boxSizing: 'border-box' }}>
          {pageIdx === 0 ? (
            <div style={{ marginBottom: BLOCK_GAP }}>{blocks[0].node}</div>
          ) : (
            showContinuationHeader ? (
              <ContinuationHeader name={continuationName || data.personal.name} text={continuationText} showLine={showContinuationLine} />
            ) : null
          )}
          {indices.map((idx) => {
            const isVeryLastBlock = idx === flowBlocks.length - 1
            return (
              <div key={flowBlocks[idx].key} style={{ marginBottom: isVeryLastBlock ? 0 : BLOCK_GAP }}>
                {flowBlocks[idx].node}
              </div>
            )
          })}
        </div>
      </A4Page>
    ))
  }, [ready, heights, blocks, data.personal.name, showContinuationHeader, continuationName, continuationText, showContinuationLine])

  return { pages, measurer }
}
