import { useMemo } from 'react'
import type { ReactNode } from 'react'
import type { PagePadding, PreferredResumeSummaryLayout, ResumeData, SkillEntry } from '../../data/types'
import { A4Page } from '../preview/A4Page'
import { useMeasuredHeights, packIntoPages, type FlowBlock } from '../preview/pagination'
import { MM_TO_PX, PAGE_H_MM, PAGE_W_MM } from '../preview/constants'
import { PREFERRED_PALETTES, DEFAULT_PREFERRED_PALETTE_ID } from '../../data/preferredPalettes'
import { RichTextContent, RichTextLink, toExternalUrl } from '../ui/RichText'

// Ditto port of the provided "Jordan Okafor" resume.html - colors, fonts and
// spacing intentionally match the source CSS custom properties exactly. Only
// the accent/chip/stripe hues are swappable (via the palette picker); the
// neutral paper/text/sub/rule tones stay fixed to the reference.
const NEUTRAL = {
  light: { paper: '#FFFFFF', text: '#111827', sub: '#0E1117', rule: '#E5E7EB' },
  dark: { paper: '#131F1D', text: '#E8EEED', sub: '#7FA89E', rule: '#1F302E' },
}

function getPalette(darkMode: boolean, paletteId: string) {
  const accent = PREFERRED_PALETTES.find((p) => p.id === paletteId) ?? PREFERRED_PALETTES.find((p) => p.id === DEFAULT_PREFERRED_PALETTE_ID)!
  return { ...NEUTRAL[darkMode ? 'dark' : 'light'], ...accent[darkMode ? 'dark' : 'light'] }
}

type Pal = ReturnType<typeof getPalette>

const FONT = "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"

const DEFAULT_PAGE_PADDING: PagePadding = { top: 40, right: 52, bottom: 44, left: 52 }
const MAX_PAGE_PADDING = 300
const CONTINUATION_HEADER_H = 36
const SECTION_GAP = 22

export function groupSkillsByCategory(skills: SkillEntry[]): { category: string; names: string }[] {
  const order: string[] = []
  const byCategory = new Map<string, string[]>()
  for (const s of skills) {
    const cat = s.category?.trim() || 'Skills'
    if (!byCategory.has(cat)) {
      byCategory.set(cat, [])
      order.push(cat)
    }
    byCategory.get(cat)!.push(s.name)
  }
  return order.map((category) => ({ category, names: byCategory.get(category)!.join(', ') }))
}

function SectionLabel({ children, pal }: { children: ReactNode; pal: Pal }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
      <span style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: pal.accent, whiteSpace: 'nowrap' }}>
        {children}
      </span>
      <div style={{ flex: 1, height: 1, background: pal.rule }} />
    </div>
  )
}

function HeaderBlock({ data, pal, nameLayout }: { data: ResumeData; pal: Pal; nameLayout: 'single' | 'stacked' }) {
  const { personal } = data
  const [first, ...rest] = (personal.name || 'Your Name').split(' ')
  const stackedName = nameLayout === 'stacked' && Boolean(personal.photo) && rest.length > 0
  const contactItems = [
    personal.email,
    personal.phone,
    personal.location,
    personal.linkedin,
    personal.github,
  ].filter(Boolean) as string[]
  const contactBlock = contactItems.length > 0 && (
    <div
      style={{
        fontSize: personal.photo ? 12.5 : 11.5,
        color: pal.sub,
        display: personal.photo ? 'flex' : 'flex',
        flexDirection: personal.photo ? 'column' : undefined,
        gap: personal.photo ? 8 : undefined,
        flexWrap: personal.photo ? undefined : 'wrap',
        lineHeight: personal.photo ? 1.5 : 1.9,
      }}
    >
      {contactItems.map((item, i) => (
        <span key={i} style={{ display: 'flex', alignItems: 'center' }}>
          {personal.photo && <span style={{ marginRight: 7, color: pal.accent, fontSize: 10 }}>{'•'}</span>}
          {!personal.photo && i > 0 && <span style={{ margin: '0 9px', color: pal.rule, fontWeight: 700 }}>|</span>}
          {item === personal.linkedin ? (
            <RichTextLink value={personal.linkedin} href={toExternalUrl(personal.linkedin)} style={{ color: '#111827', overflowWrap: 'anywhere' }} />
          ) : item === personal.github ? (
            <RichTextLink value={personal.github} href={toExternalUrl(personal.github)} style={{ color: '#111827', overflowWrap: 'anywhere' }} />
          ) : item === personal.email ? (
            <a href={`mailto:${item}`} style={{ color: '#111827', textDecoration: 'none', overflowWrap: 'anywhere' }}>{item}</a>
          ) : (
            <span style={{ color: item === personal.phone ? '#111827' : pal.sub, overflowWrap: 'anywhere' }}>{item}</span>
          )}
        </span>
      ))}
    </div>
  )

  return (
    <div
      style={{
        display: personal.photo ? 'grid' : 'flex',
        gridTemplateColumns: personal.photo ? '160px minmax(0, 1fr) minmax(160px, 30%)' : undefined,
        alignItems: personal.photo ? 'center' : undefined,
        gap: 24,
        marginBottom: SECTION_GAP,
      }}
    >
      {personal.photo && (
        <div
          style={{
            width: 160, height: 160, borderRadius: 12, backgroundColor: pal.chipTx, backgroundSize: 'cover',
            backgroundPosition: 'center', backgroundImage: `url(${personal.photo})`,
          }}
        />
      )}
      <div style={{ minWidth: 0 }}>
        <h1 style={{ fontSize: 38, fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.025em', color: pal.text, margin: '0 0 5px', overflowWrap: 'anywhere' }}>
          {stackedName ? <><span style={{ display: 'block' }}>{first}</span><span style={{ display: 'block' }}>{rest.join(' ')}</span></> : personal.name || 'Your Name'}
        </h1>
        {personal.title && (
          <div style={{ fontSize: 13, fontWeight: 500, color: pal.sub, marginBottom: 12 }}>{personal.title}</div>
        )}
        {!personal.photo && contactBlock}
      </div>
      {personal.photo && contactBlock}
    </div>
  )
}

function ContinuationHeader({ name, text, showLine, pal }: { name: string; text: string; showLine: boolean; pal: Pal }) {
  return (
    <div
      style={{
        height: CONTINUATION_HEADER_H, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        borderBottom: showLine ? `1px solid ${pal.rule}` : 'none', marginBottom: SECTION_GAP,
      }}
    >
      <span style={{ fontSize: 12, fontWeight: 700, color: pal.text }}>{name || 'Your Name'}</span>
      <span style={{ fontSize: 10.5, color: pal.sub, fontStyle: 'italic' }}>{text || ''}</span>
    </div>
  )
}

function buildBlocks(data: ResumeData, pal: Pal, nameLayout: 'single' | 'stacked', summaryLayout: PreferredResumeSummaryLayout): FlowBlock[] {
  const blocks: FlowBlock[] = [{ key: 'header', node: <HeaderBlock data={data} pal={pal} nameLayout={nameLayout} /> }]

  if (data.summary) {
    blocks.push({
      key: 'summary',
      node: (
        <div>
          <SectionLabel pal={pal}>Summary</SectionLabel>
          <p style={{ fontSize: 13, lineHeight: summaryLayout.lineHeight, color: pal.text, maxWidth: `${summaryLayout.width}ch`, textAlign: summaryLayout.textAlign, margin: 0, overflowWrap: 'anywhere' }}>{data.summary}</p>
        </div>
      ),
    })
  }

  if (data.experience.length > 0) {
    data.experience.forEach((job, i) => {
      blocks.push({
        key: `exp-${job.id}`,
        node: (
          <div>
            {i === 0 && <SectionLabel pal={pal}>Experience</SectionLabel>}
            <div style={{ marginBottom: i < data.experience.length - 1 ? 18 : 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, marginBottom: 1 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: pal.text }}>{job.position || 'Position'}</span>
                <span style={{ fontSize: 11, fontWeight: 500, color: pal.sub, flexShrink: 0, whiteSpace: 'nowrap' }}>
                  {job.startDate} – {job.current ? 'Present' : job.endDate}
                </span>
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, color: pal.accent, marginBottom: 8 }}>
                {[job.company, job.location].filter(Boolean).join(' · ')}
              </div>
              {job.description && <p style={{ fontSize: 12.5, lineHeight: 1.65, color: pal.text, margin: '0 0 5px' }}>{job.description}</p>}
              {job.highlights.filter((h) => h.trim()).length > 0 && (
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {job.highlights.filter((h) => h.trim()).map((h, hi) => (
                    <li key={hi} style={{ fontSize: 12.5, lineHeight: 1.65, color: pal.text, paddingLeft: 15, position: 'relative', overflowWrap: 'anywhere' }}>
                      <span style={{ position: 'absolute', left: 0, color: pal.accent, fontWeight: 700 }}>›</span>
                      {h}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ),
      })
    })
  }

  if (data.skills.length > 0) {
    blocks.push({
      key: 'skills',
      node: (
        <div>
          <SectionLabel pal={pal}>Skills</SectionLabel>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            flexWrap: 'nowrap',
            gap: 6,
          }}>
            {groupSkillsByCategory(data.skills).map((g, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'baseline' }}>
                <span style={{ fontSize: 10.5, fontWeight: 700, color: pal.text, flexShrink: 0, width: 100 }}>{g.category}</span>
                <span style={{ fontSize: 12.5, color: pal.sub, lineHeight: 1.5, overflowWrap: 'anywhere' }}>{g.names}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    })
  }

  if (data.certifications && data.certifications.length > 0) {
    blocks.push({
      key: 'certifications',
      node: (
        <div>
          <SectionLabel pal={pal}>Certifications</SectionLabel>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${data.certificationColumns ?? 2}, minmax(0, 1fr))`, gap: 10 }}>
            {data.certifications.map((certification) => (
              <div key={certification.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16 }}>
                  <span style={{ fontSize: 13, color: pal.text, overflowWrap: 'anywhere', whiteSpace: 'pre-wrap' }}>
                    <RichTextContent value={certification.name || 'Certification'} defaultBold />
                  </span>
                  {[certification.issuer, certification.year].filter(Boolean).length > 0 && (
                    <span style={{ fontSize: 11, color: pal.sub, flexShrink: 0, textAlign: 'right' }}>
                      {[certification.issuer, certification.year].filter(Boolean).join(' - ')}
                    </span>
                  )}
                </div>
                {certification.description && (
                  <div style={{ fontSize: 12.5, lineHeight: 1.6, color: pal.text, overflowWrap: 'anywhere', whiteSpace: 'pre-wrap' }}>
                    <RichTextContent value={certification.description} />
                  </div>
                )}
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
          <SectionLabel pal={pal}>Projects</SectionLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {data.projects.map((project) => (
              <div key={project.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16 }}>
                  <span style={{ fontSize: 13.5, fontWeight: 700, color: pal.text, overflowWrap: 'anywhere' }}>
                    {project.name || 'Project Name'}
                  </span>
                  {(project.startDate || project.endDate || project.current) && (
                    <span style={{ fontSize: 11, color: pal.sub, flexShrink: 0, whiteSpace: 'nowrap' }}>
                      {project.startDate} – {project.current ? 'Present' : project.endDate}
                    </span>
                  )}
                </div>
                {project.technologies && (
                  <div style={{ fontSize: 12, fontWeight: 600, color: pal.accent, marginBottom: 4, overflowWrap: 'anywhere' }}>
                    {project.technologies}
                  </div>
                )}
                {project.description && (
                  <div style={{ fontSize: 12.5, lineHeight: 1.6, color: pal.text, overflowWrap: 'anywhere' }}>
                    {project.description}
                  </div>
                )}
                {project.url && (
                  <div style={{ fontSize: 11, color: pal.sub, marginTop: 3, overflowWrap: 'anywhere' }}>
                    {project.url}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ),
    })
  }


  if (data.education.length > 0) {
    data.education.forEach((edu, i) => {
      blocks.push({
        key: `edu-${edu.id}`,
        node: (
          <div>
            {i === 0 && <SectionLabel pal={pal}>Education</SectionLabel>}
            <div style={{ marginBottom: i < data.education.length - 1 ? 14 : 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16 }}>
                <span style={{ fontSize: 13.5, fontWeight: 700, color: pal.text }}>{edu.degree || 'Degree Name'}</span>
                <span style={{ fontSize: 11, color: pal.sub, flexShrink: 0 }}>{edu.startDate ? `${edu.startDate} – ${edu.endDate}` : edu.endDate}</span>
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, color: pal.accent, marginBottom: 1, overflowWrap: 'anywhere' }}>
                {edu.institution}{edu.field ? `, ${edu.field}` : ''}
              </div>
              {edu.description && <div style={{ fontSize: 11.5, color: pal.sub, overflowWrap: 'anywhere' }}>{edu.description}</div>}
            </div>
          </div>
        ),
      })
    })
  }

  if (data.languages && data.languages.length > 0) {
    blocks.push({
      key: 'languages',
      node: (
        <div>
          <SectionLabel pal={pal}>Languages</SectionLabel>
          <div style={{
            display: 'flex',
            flexDirection: data.languageLayout === 'column' ? 'column' : 'row',
            flexWrap: data.languageLayout === 'column' ? 'nowrap' : 'wrap',
            gap: data.languageLayout === 'column' ? 6 : '6px 16px',
          }}>
            {data.languages.map((language) => (
              <div
                key={language.id}
                style={{
                  display: 'flex',
                  justifyContent: data.languageLayout === 'column' ? 'space-between' : 'flex-start',
                  alignItems: 'baseline',
                  gap: data.languageLayout === 'column' ? 16 : 5,
                }}
              >
                <span style={{ fontSize: 12.5, color: pal.text, overflowWrap: 'anywhere' }}>{language.name}</span>
                {language.level && (
                  <span style={{ fontSize: 11, color: pal.sub, flexShrink: 0 }}>
                    {data.languageLayout === 'column' ? language.level : `(${language.level})`}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      ),
    })
  }

  
  return blocks
}

export function usePreferredResumePages(
  data: ResumeData,
  darkMode: boolean,
  paletteId: string = DEFAULT_PREFERRED_PALETTE_ID,
  showContinuationHeader = true,
  showTopRule = true,
  nameLayout: 'single' | 'stacked' = 'single',
  continuationName = '',
  continuationText = 'continued',
  showContinuationLine = true,
  pagePadding: PagePadding = DEFAULT_PAGE_PADDING,
  summaryLayout: PreferredResumeSummaryLayout = { width: 68, textAlign: 'left', lineHeight: 1.7 },
): { pages: ReactNode[]; measurer: ReactNode } {
  const pal = useMemo(() => getPalette(darkMode, paletteId), [darkMode, paletteId])
  const blocks = useMemo(() => buildBlocks(data, pal, nameLayout, summaryLayout), [data, pal, nameLayout, summaryLayout])
  const normalizedPadding = {
    top: Math.min(MAX_PAGE_PADDING, Math.max(0, pagePadding.top)),
    right: Math.min(MAX_PAGE_PADDING, Math.max(0, pagePadding.right)),
    bottom: Math.min(MAX_PAGE_PADDING, Math.max(0, pagePadding.bottom)),
    left: Math.min(MAX_PAGE_PADDING, Math.max(0, pagePadding.left)),
  }
  const horizontalPadding = normalizedPadding.left + normalizedPadding.right
  const contentWidthPx = PAGE_W_MM * MM_TO_PX - horizontalPadding
  const totalContentHeightPx = PAGE_H_MM * MM_TO_PX
    - normalizedPadding.top
    - normalizedPadding.bottom
  const { heights, measurer, ready } = useMeasuredHeights(blocks, contentWidthPx, [data, darkMode, paletteId, summaryLayout])
  const padding = `${normalizedPadding.top}px ${normalizedPadding.right}px ${normalizedPadding.bottom}px ${normalizedPadding.left}px`

  const pages = useMemo(() => {
    const pageStyle: React.CSSProperties = {
      background: pal.paper,
      ...(showTopRule ? { borderTop: `4px solid ${pal.stripe}` } : {}),
      fontFamily: FONT,
      height: '100%',
      boxSizing: 'border-box',
    }

    if (!ready) {
      return [
        <A4Page key="p0">
          <div style={{ ...pageStyle, padding }}>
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

    const firstBudget = totalContentHeightPx - headerHeight - SECTION_GAP
    const restBudget = showContinuationHeader ? totalContentHeightPx - CONTINUATION_HEADER_H : totalContentHeightPx

    const grouped = packIntoPages(flowHeights, (pageIdx) => (pageIdx === 0 ? firstBudget : restBudget))

    return grouped.map((indices, pageIdx) => (
      <A4Page key={pageIdx}>
        <div style={{ ...pageStyle, padding }}>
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
  }, [ready, heights, blocks, data.personal.name, pal, showContinuationHeader, showTopRule, continuationName, continuationText, showContinuationLine, padding, totalContentHeightPx])

  return { pages, measurer }
}
