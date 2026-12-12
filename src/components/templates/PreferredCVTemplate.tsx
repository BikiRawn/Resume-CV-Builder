import { useMemo } from 'react'
import type { ReactNode } from 'react'
import type { ResumeData } from '../../data/types'
import { A4Page } from '../preview/A4Page'
import { useMeasuredHeights, packIntoPages, type FlowBlock } from '../preview/pagination'
import { MM_TO_PX, PAGE_H_MM, PAGE_W_MM } from '../preview/constants'
import { groupSkillsByCategory } from './PreferredResumeTemplate'
import { PREFERRED_PALETTES, DEFAULT_PREFERRED_PALETTE_ID } from '../../data/preferredPalettes'
import { RichTextLink, toExternalUrl } from '../ui/RichText'

// Ditto port of the provided "Dr. Priya Sharma" cv.html - colors, fonts and
// spacing intentionally match the source CSS custom properties exactly. Only
// the accent/chip hues are swappable (via the palette picker); the neutral
// paper/text/sub/rule tones stay fixed to the reference.
const NEUTRAL = {
  light: { paper: '#F9F8F4', text: '#1E2228', sub: '#5F6B76', rule: '#D3D0C8' },
  dark: { paper: '#161F18', text: '#E8EDE9', sub: '#889C8E', rule: '#243028' },
}

function getPalette(darkMode: boolean, paletteId: string) {
  const accent = PREFERRED_PALETTES.find((p) => p.id === paletteId) ?? PREFERRED_PALETTES.find((p) => p.id === DEFAULT_PREFERRED_PALETTE_ID)!
  return { ...NEUTRAL[darkMode ? 'dark' : 'light'], ...accent[darkMode ? 'dark' : 'light'] }
}

const SERIF = "'EB Garamond', Georgia, 'Times New Roman', serif"
const SANS = "'Lato', system-ui, sans-serif"

const PAD_X = 64
const PAD_TOP = 48
const PAD_BOTTOM = 48
const CONTINUATION_HEADER_H = 36
const SECTION_GAP = 26

const CONTENT_WIDTH_PX = PAGE_W_MM * MM_TO_PX - PAD_X * 2
const TOTAL_CONTENT_HEIGHT_PX = PAGE_H_MM * MM_TO_PX - PAD_TOP - PAD_BOTTOM

type Pal = ReturnType<typeof getPalette>

function SectionLabel({ children, pal }: { children: ReactNode; pal: Pal }) {
  return (
    <span
      style={{
        display: 'block', fontFamily: SANS, fontSize: 9, fontWeight: 700, letterSpacing: '0.2em',
        textTransform: 'uppercase', color: pal.accent, borderBottom: `1.5px solid ${pal.accent}`,
        paddingBottom: 6, marginBottom: 15, opacity: 0.85,
      }}
    >
      {children}
    </span>
  )
}

function HeaderBlock({ data, pal }: { data: ResumeData; pal: Pal }) {
  const { personal } = data
  const contactItems = [
    personal.email,
    personal.phone,
    personal.website,
    personal.googleScholar,
    personal.orcid && `ORCID ${personal.orcid}`,
  ].filter(Boolean) as string[]

  return (
    <div style={{ textAlign: 'center' }}>
      <h1 style={{ fontSize: 52, fontWeight: 500, lineHeight: 1.04, letterSpacing: '-0.015em', color: pal.text, margin: '0 0 7px', overflowWrap: 'anywhere' }}>
        {personal.name || 'Your Name'}
      </h1>
      {personal.title && <div style={{ fontSize: 14.5, fontStyle: 'italic', color: pal.sub, marginBottom: 2 }}>{personal.title}</div>}
      {(personal.institution || personal.location) && (
        <div style={{ fontFamily: SANS, fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', color: pal.accent, textTransform: 'uppercase', marginBottom: 14 }}>
          {personal.institution || personal.location}
        </div>
      )}
      {contactItems.length > 0 && (
        <div style={{ fontFamily: SANS, fontSize: 12, color: pal.sub, lineHeight: 2 }}>
          {contactItems.map((item, i) => (
            <span key={i}>
              {i > 0 && <span style={{ margin: '0 8px', opacity: 0.4 }}>·</span>}
              {item === personal.website ? (
                <RichTextLink value={personal.website} href={toExternalUrl(personal.website)} style={{ color: '#111827' }} />
              ) : item === personal.googleScholar ? (
                <a href={toExternalUrl(item)} target="_blank" rel="noopener noreferrer" style={{ color: '#111827', textDecoration: 'none' }}>{item}</a>
              ) : item === personal.email ? (
                <a href={`mailto:${item}`} style={{ color: '#111827', textDecoration: 'none' }}>{item}</a>
              ) : (
                <span style={{ color: item === personal.phone ? '#111827' : pal.sub }}>{item}</span>
              )}
            </span>
          ))}
        </div>
      )}
      <hr style={{ marginTop: 22, border: 'none', borderTop: `1.5px solid ${pal.accent}`, opacity: 0.22 }} />
    </div>
  )
}

function ContinuationHeader({ name, text, showLine, pal }: { name: string; text: string; showLine: boolean; pal: Pal }) {
  return (
    <div
      style={{
        height: CONTINUATION_HEADER_H, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        borderBottom: showLine ? `1px solid ${pal.rule}` : 'none', marginBottom: SECTION_GAP, fontFamily: SANS,
      }}
    >
      <span style={{ fontSize: 12, fontWeight: 700, color: pal.text }}>{name || 'Your Name'}</span>
      <span style={{ fontSize: 10.5, color: pal.sub, fontStyle: 'italic' }}>{text || ''}</span>
    </div>
  )
}

/** Same heading-on-first-entry pattern used elsewhere: a multi-entry section
 * becomes one block per entry so a long list paginates gracefully instead of
 * jumping as a whole. A top rule line stands in for the reference's `<hr
 * class="divider">` between sections. */
function buildEntryBlocks<T>(
  keyPrefix: string,
  label: string,
  items: T[],
  renderEntry: (item: T, index: number) => ReactNode,
  pal: Pal,
  isFirstSection: boolean,
  entryGap = 15,
): FlowBlock[] {
  return items.map((item, i) => ({
    key: `${keyPrefix}-${i}`,
    node: (
      <div style={i === 0 && !isFirstSection ? { paddingTop: SECTION_GAP, borderTop: `1px solid ${pal.rule}` } : undefined}>
        {i === 0 && <SectionLabel pal={pal}>{label}</SectionLabel>}
        <div style={{ marginBottom: i < items.length - 1 ? entryGap : 0 }}>{renderEntry(item, i)}</div>
      </div>
    ),
  }))
}

function buildBlocks(data: ResumeData, pal: Pal): FlowBlock[] {
  const blocks: FlowBlock[] = [{ key: 'header', node: <HeaderBlock data={data} pal={pal} /> }]
  let isFirstSection = true
  const nextIsFirst = () => {
    const v = isFirstSection
    isFirstSection = false
    return v
  }

  if (data.researchInterests) {
    blocks.push({
      key: 'research-interests',
      node: (
        <div>
          <SectionLabel pal={pal}>Research Interests</SectionLabel>
          <p style={{ fontSize: 14.5, fontStyle: 'italic', lineHeight: 1.75, color: pal.text, maxWidth: '64ch', margin: 0, overflowWrap: 'anywhere' }}>
            {data.researchInterests}
          </p>
        </div>
      ),
    })
    nextIsFirst()
  }

  if (data.education.length > 0) {
    blocks.push(
      ...buildEntryBlocks(
        'edu',
        'Education',
        data.education,
        (edu) => (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16 }}>
              <span style={{ fontSize: 14.5, fontWeight: 600, color: pal.text }}>{edu.degree || 'Degree Name'}</span>
              <span style={{ fontFamily: SANS, fontSize: 11, color: pal.sub, flexShrink: 0 }}>
                {edu.startDate ? `${edu.startDate} – ${edu.endDate}` : edu.endDate}
              </span>
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 500, color: pal.accent, margin: '2px 0', overflowWrap: 'anywhere' }}>
              {edu.institution}{edu.field ? `, ${edu.field}` : ''}
            </div>
            {edu.description && <div style={{ fontSize: 13, color: pal.sub, fontStyle: 'italic', lineHeight: 1.55, overflowWrap: 'anywhere' }}>{edu.description}</div>}
          </div>
        ),
        pal,
        nextIsFirst(),
      ),
    )
  }

  if (data.experience.length > 0) {
    blocks.push(
      ...buildEntryBlocks(
        'pos',
        'Academic Positions',
        data.experience,
        (job) => (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16 }}>
              <span style={{ fontSize: 14.5, fontWeight: 600, color: pal.text }}>{job.position || 'Position'}</span>
              <span style={{ fontFamily: SANS, fontSize: 11, color: pal.sub, flexShrink: 0, whiteSpace: 'nowrap' }}>
                {job.startDate} – {job.current ? 'Present' : job.endDate}
              </span>
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 500, color: pal.accent, margin: '2px 0', overflowWrap: 'anywhere' }}>
              {[job.company, job.location].filter(Boolean).join(', ')}
            </div>
            {job.description && <div style={{ fontSize: 13, color: pal.sub, fontStyle: 'italic', lineHeight: 1.55, overflowWrap: 'anywhere' }}>{job.description}</div>}
          </div>
        ),
        pal,
        nextIsFirst(),
      ),
    )
  }

  if (data.publications && data.publications.length > 0) {
    blocks.push(
      ...buildEntryBlocks(
        'pub',
        'Selected Publications',
        data.publications,
        (p, i) => (
          <div style={{ display: 'flex', gap: 8 }}>
            <span style={{ fontFamily: SANS, fontSize: 10.5, fontWeight: 700, color: pal.sub, flexShrink: 0 }}>{i + 1}.</span>
            <div>
              <span style={{ fontSize: 13.5, lineHeight: 1.7, color: pal.text, overflowWrap: 'anywhere' }}>
                <strong>{p.authors}</strong>. "{p.title}."
                {p.journal && <> <em>{p.journal}</em></>}
                {p.citation && <> {p.citation}</>}
                {p.year && <>, {p.year}</>}.
              </span>
              {p.doi && <div style={{ fontFamily: SANS, fontSize: 10.5, color: pal.accent, marginTop: 1 }}>doi:{p.doi}</div>}
            </div>
          </div>
        ),
        pal,
        nextIsFirst(),
        13,
      ),
    )
  }

  if (data.talks && data.talks.length > 0) {
    blocks.push(
      ...buildEntryBlocks(
        'talk',
        'Conference Presentations',
        data.talks,
        (t) => (
          <div style={{ paddingLeft: 16, position: 'relative' }}>
            <span style={{ position: 'absolute', left: 0, color: pal.accent }}>–</span>
            <span style={{ fontSize: 13.5, lineHeight: 1.65, color: pal.text, overflowWrap: 'anywhere' }}>
              "{t.title}."{t.venue && <> <em>{t.venue}</em></>}{t.date && <> {t.date}.</>}
              {t.type && (
                <span
                  style={{
                    fontFamily: SANS, fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em',
                    color: pal.chipTx, background: pal.chipBg, padding: '1px 6px', borderRadius: 2, marginLeft: 5, position: 'relative', top: -1,
                  }}
                >
                  {t.type}
                </span>
              )}
            </span>
          </div>
        ),
        pal,
        nextIsFirst(),
        10,
      ),
    )
  }

  if (data.grants && data.grants.length > 0) {
    blocks.push(
      ...buildEntryBlocks(
        'grant',
        'Grants & Funding',
        data.grants,
        (g) => (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16 }}>
              <span style={{ fontSize: 14.5, fontWeight: 600, color: pal.text }}>{g.name}</span>
              {g.period && <span style={{ fontFamily: SANS, fontSize: 11, color: pal.sub, flexShrink: 0 }}>{g.period}</span>}
            </div>
            {g.description && <div style={{ fontSize: 13, fontStyle: 'italic', color: pal.text, margin: '2px 0 1px' }}>{g.description}</div>}
            {g.amount && <div style={{ fontFamily: SANS, fontSize: 11.5, color: pal.sub }}>{g.amount}</div>}
          </div>
        ),
        pal,
        nextIsFirst(),
      ),
    )
  }

  if (data.teaching && data.teaching.length > 0) {
    blocks.push(
      ...buildEntryBlocks(
        'teach',
        'Teaching Experience',
        data.teaching,
        (t) => (
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: pal.text }}>{t.course}</div>
            <div style={{ fontSize: 13, color: pal.sub, fontStyle: 'italic' }}>
              {[t.institution, t.role, t.period].filter(Boolean).join(' · ')}
            </div>
          </div>
        ),
        pal,
        nextIsFirst(),
        10,
      ),
    )
  }

  if (data.service && data.service.length > 0) {
    blocks.push({
      key: 'service',
      node: (
        <div style={!isFirstSection ? { paddingTop: SECTION_GAP, borderTop: `1px solid ${pal.rule}` } : undefined}>
          <SectionLabel pal={pal}>Service & Outreach</SectionLabel>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 7 }}>
            {data.service!.map((s) => (
              <li key={s.id} style={{ fontSize: 13.5, lineHeight: 1.6, color: pal.text, paddingLeft: 14, position: 'relative', overflowWrap: 'anywhere' }}>
                <span style={{ position: 'absolute', left: 0, color: pal.accent, fontWeight: 700 }}>·</span>
                {s.text}
              </li>
            ))}
          </ul>
        </div>
      ),
    })
    nextIsFirst()
  }

  if (data.honors && data.honors.length > 0) {
    blocks.push(
      ...buildEntryBlocks(
        'honor',
        'Awards & Honors',
        data.honors,
        (h) => (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16 }}>
            <span style={{ fontSize: 14.5, fontWeight: 600, color: pal.text }}>{h.title}</span>
            {h.year && <span style={{ fontFamily: SANS, fontSize: 11, color: pal.sub, flexShrink: 0 }}>{h.year}</span>}
          </div>
        ),
        pal,
        nextIsFirst(),
      ),
    )
  }

  if (data.skills.length > 0) {
    blocks.push({
      key: 'skills',
      node: (
        <div style={!isFirstSection ? { paddingTop: SECTION_GAP, borderTop: `1px solid ${pal.rule}` } : undefined}>
          <SectionLabel pal={pal}>Technical Skills</SectionLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {groupSkillsByCategory(data.skills).map((g, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'baseline' }}>
                <span style={{ fontFamily: SANS, fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: pal.sub, width: 108, flexShrink: 0 }}>
                  {g.category}
                </span>
                <span style={{ fontSize: 13.5, color: pal.text, overflowWrap: 'anywhere' }}>{g.names}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    })
    nextIsFirst()
  }

  if (data.referencesNote) {
    blocks.push({
      key: 'references',
      node: (
        <div style={!isFirstSection ? { paddingTop: SECTION_GAP, borderTop: `1px solid ${pal.rule}` } : undefined}>
          <SectionLabel pal={pal}>References</SectionLabel>
          <p style={{ fontSize: 14, fontStyle: 'italic', color: pal.sub, margin: 0, overflowWrap: 'anywhere' }}>{data.referencesNote}</p>
        </div>
      ),
    })
    nextIsFirst()
  }

  return blocks
}

export function usePreferredCVPages(
  data: ResumeData,
  darkMode: boolean,
  paletteId: string = DEFAULT_PREFERRED_PALETTE_ID,
  showContinuationHeader = true,
  continuationName = '',
  continuationText = 'continued',
  showContinuationLine = true,
): { pages: ReactNode[]; measurer: ReactNode } {
  const pal = useMemo(() => getPalette(darkMode, paletteId), [darkMode, paletteId])
  const blocks = useMemo(() => buildBlocks(data, pal), [data, pal])
  const { heights, measurer, ready } = useMeasuredHeights(blocks, CONTENT_WIDTH_PX, [data, darkMode, paletteId])

  const pages = useMemo(() => {
    const pageStyle: React.CSSProperties = { background: pal.paper, fontFamily: SERIF, fontSize: 15, lineHeight: 1.65, height: '100%', boxSizing: 'border-box' }

    if (!ready) {
      return [
        <A4Page key="p0">
          <div style={{ ...pageStyle, padding: `${PAD_TOP}px ${PAD_X}px ${PAD_BOTTOM}px` }}>
            {blocks.map((b) => (
              <div key={b.key} style={{ marginBottom: SECTION_GAP }}>{b.node}</div>
            ))}
          </div>
        </A4Page>,
      ]
    }

    const headerHeight = heights[0]
    const flowHeights = heights.slice(1).map((h, i) => h + (i < heights.length - 2 ? SECTION_GAP : 0))
    const flowBlocks = blocks.slice(1)

    const firstBudget = TOTAL_CONTENT_HEIGHT_PX - headerHeight - SECTION_GAP
    const restBudget = showContinuationHeader ? TOTAL_CONTENT_HEIGHT_PX - CONTINUATION_HEADER_H : TOTAL_CONTENT_HEIGHT_PX

    const grouped = packIntoPages(flowHeights, (pageIdx) => (pageIdx === 0 ? firstBudget : restBudget))

    return grouped.map((indices, pageIdx) => (
      <A4Page key={pageIdx}>
        <div style={{ ...pageStyle, padding: `${PAD_TOP}px ${PAD_X}px ${PAD_BOTTOM}px` }}>
          {pageIdx === 0 ? blocks[0].node : showContinuationHeader ? (
            <ContinuationHeader name={continuationName || data.personal.name} text={continuationText} showLine={showContinuationLine} pal={pal} />
          ) : null}
          {indices.map((idx) => {
            const isVeryLast = idx === flowBlocks.length - 1
            return (
              <div key={flowBlocks[idx].key} style={{ marginBottom: isVeryLast ? 0 : SECTION_GAP }}>
                {flowBlocks[idx].node}
              </div>
            )
          })}
        </div>
      </A4Page>
    ))
  }, [ready, heights, blocks, data.personal.name, pal])

  return { pages, measurer }
}
