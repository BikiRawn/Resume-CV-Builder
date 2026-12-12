import { useMemo } from 'react'
import type { ReactNode } from 'react'
import type { ResumeData } from '../../data/types'
import { A4Page } from '../preview/A4Page'
import { useMeasuredHeights, packIntoPages, type FlowBlock } from '../preview/pagination'
import { MM_TO_PX, PAGE_H_MM, PAGE_W_MM } from '../preview/constants'
import { PREFERRED_PALETTES, DEFAULT_PREFERRED_PALETTE_ID } from '../../data/preferredPalettes'
import { RichTextContent, RichTextLink, toExternalUrl } from '../ui/RichText'

// Ditto port of the provided "Alex Chen" cv.html - colors, fonts and spacing
// intentionally match the source CSS custom properties exactly. Only the
// accent/chip hues are swappable (via the shared palette picker); the
// neutral paper/text/sub/rule tones stay fixed to the reference.
const NEUTRAL = {
  light: { paper: '#F7F6F3', text: '#1C1C1E', sub: '#0E1117', rule: '#D8D5CE' },
  dark: { paper: '#161B27', text: '#ECEEF1', sub: '#8B9AB2', rule: '#252D3D' },
}

function getPalette(darkMode: boolean, paletteId: string) {
  const accent = PREFERRED_PALETTES.find((p) => p.id === paletteId) ?? PREFERRED_PALETTES.find((p) => p.id === DEFAULT_PREFERRED_PALETTE_ID)!
  return { ...NEUTRAL[darkMode ? 'dark' : 'light'], ...accent[darkMode ? 'dark' : 'light'] }
}

type Pal = ReturnType<typeof getPalette>

const SERIF = "'Cormorant Garamond', Georgia, 'Times New Roman', serif"
const SANS = "'DM Sans', system-ui, -apple-system, sans-serif"

const PAD_X = 60
const PAD_TOP = 54
const PAD_BOTTOM = 54
const CONTINUATION_HEADER_H = 36
const SECTION_GAP = 30

const CONTENT_WIDTH_PX = PAGE_W_MM * MM_TO_PX - PAD_X * 2
const TOTAL_CONTENT_HEIGHT_PX = PAGE_H_MM * MM_TO_PX - PAD_TOP - PAD_BOTTOM

function SectionLabel({ children, pal }: { children: ReactNode; pal: Pal }) {
  return (
    <span
      style={{
        display: 'inline-block', fontSize: 10, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase',
        color: pal.accent, paddingLeft: 10, borderLeft: `3px solid ${pal.accent}`, lineHeight: 1.3, marginBottom: 16,
      }}
    >
      {children}
    </span>
  )
}

function HeaderBlock({ data, pal }: { data: ResumeData; pal: Pal }) {
  const { personal } = data
  const contactItems = [personal.email, personal.phone, personal.location, personal.linkedin, personal.github].filter(Boolean) as string[]

  return (
    <div>
      <h1
        style={{
          fontFamily: SERIF, fontSize: 56, fontWeight: 600, lineHeight: 1.02, letterSpacing: '-0.015em',
          color: pal.text, margin: '0 0 6px', overflowWrap: 'anywhere',
        }}
      >
        {personal.name || 'Your Name'}
      </h1>
      {personal.title && (
        <p style={{ fontSize: 13.5, fontWeight: 500, color: pal.sub, letterSpacing: '0.03em', margin: '0 0 16px' }}>{personal.title}</p>
      )}
      {contactItems.length > 0 && (
        <div style={{ fontSize: 12.5, color: pal.sub, lineHeight: 1.9 }}>
          {contactItems.map((item, i) => (
            <span key={i}>
              {i > 0 && <span style={{ margin: '0 7px', opacity: 0.45 }}>·</span>}
              {item === personal.linkedin ? (
                <RichTextLink value={personal.linkedin} href={toExternalUrl(personal.linkedin)} style={{ color: '#111827', overflowWrap: 'anywhere' }} />
              ) : item === personal.github ? (
                <RichTextLink value={personal.github} href={toExternalUrl(personal.github)} style={{ color: '#111827', overflowWrap: 'anywhere' }} />
              ) : (
                <span style={{ color: item === personal.phone ? '#111827' : pal.sub, overflowWrap: 'anywhere' }}>{item}</span>
              )}
            </span>
          ))}
        </div>
      )}
      <hr style={{ marginTop: 22, border: 'none', borderTop: `1.5px solid ${pal.accent}`, opacity: 0.18 }} />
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
      <span style={{ fontSize: 12, fontWeight: 600, color: pal.text }}>{name || 'Your Name'}</span>
      <span style={{ fontSize: 10.5, color: pal.sub, fontStyle: 'italic' }}>{text || ''}</span>
    </div>
  )
}

function buildBlocks(data: ResumeData, pal: Pal): FlowBlock[] {
  const blocks: FlowBlock[] = [{ key: 'header', node: <HeaderBlock data={data} pal={pal} /> }]

  // The reference (Alex Chen) has no divider lines between sections at all -
  // just `.section { margin-top: 30px }` applied uniformly. Every block here
  // relies solely on gapAfter (defaulting to SECTION_GAP) for that spacing;
  // no per-block border/padding "divider" treatment, which would double up
  // with the preceding block's own gap and waste real page space.

  if (data.summary) {
    blocks.push({
      key: 'profile',
      node: (
        <div>
          <SectionLabel pal={pal}>Profile</SectionLabel>
          <p style={{ fontSize: 13.5, lineHeight: 1.75, color: pal.text, maxWidth: '66ch', margin: 0, overflowWrap: 'anywhere' }}>{data.summary}</p>
        </div>
      ),
    })
  }

  if (data.skills.length > 0) {
    blocks.push({
      key: 'skills',
      node: (
        <div>
          <SectionLabel pal={pal}>Core Skills</SectionLabel>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {data.skills.map((s) => (
              <span
                key={s.id}
                style={{ background: pal.chipBg, color: pal.chipTx, fontSize: 11.5, fontWeight: 500, padding: '4px 11px', borderRadius: 3, lineHeight: 1.5 }}
              >
                {s.name}
              </span>
            ))}
          </div>
        </div>
      ),
    })
  }

  if (data.experience.length > 0) {
    const ENTRY_GAP = 22
    const BULLET_GAP = 5

    const bulletLi = (h: string, hi: number) => (
      <li
        key={hi}
        style={{ fontSize: 13, lineHeight: 1.65, color: pal.text, paddingLeft: 16, position: 'relative', overflowWrap: 'anywhere' }}
      >
        <span style={{ position: 'absolute', left: 0, top: 0, color: pal.accent, fontWeight: 700 }}>›</span>
        {h}
      </li>
    )

    data.experience.forEach((job, i) => {
      const isLast = i === data.experience.length - 1
      const tailGap = isLast ? SECTION_GAP : ENTRY_GAP
      const hs = job.highlights.filter((h) => h.trim())
      const [first, ...rest] = hs

      // Head block: heading + org + description + first bullet. Each remaining
      // bullet is its own flow block so a long entry keeps filling the current
      // page and only its overflow moves to the next page.
      blocks.push({
        key: `exp-${job.id}-head`,
        gapAfter: rest.length > 0 ? BULLET_GAP : tailGap,
        node: (
          <div>
            {i === 0 && <SectionLabel pal={pal}>Experience</SectionLabel>}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16 }}>
              <span style={{ fontSize: 14.5, fontWeight: 600, color: pal.text }}>{job.position || 'Position'}</span>
              <span style={{ fontSize: 11.5, color: pal.sub, whiteSpace: 'nowrap', flexShrink: 0 }}>
                {job.startDate} – {job.current ? 'Present' : job.endDate}
              </span>
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 500, color: pal.accent, margin: '2px 0 9px' }}>
              {[job.company, job.location].filter(Boolean).join(' · ')}
            </div>
            {job.description && <p style={{ fontSize: 13, lineHeight: 1.65, color: pal.text, margin: '0 0 5px' }}>{job.description}</p>}
            {first !== undefined && (
              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>{bulletLi(first, 0)}</ul>
            )}
          </div>
        ),
      })

      rest.forEach((h, hi) => {
        blocks.push({
          key: `exp-${job.id}-b${hi}`,
          gapAfter: hi === rest.length - 1 ? tailGap : BULLET_GAP,
          node: <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>{bulletLi(h, hi + 1)}</ul>,
        })
      })
    })
  }

  const hasCerts = data.certifications && data.certifications.length > 0
  if (data.education.length > 0 || hasCerts) {
    const ENTRY_GAP = 14
    data.education.forEach((edu, i) => {
      const isLastEduEntry = i === data.education.length - 1
      blocks.push({
        key: `edu-${edu.id}`,
        gapAfter: !isLastEduEntry ? ENTRY_GAP : hasCerts ? 12 : SECTION_GAP,
        node: (
          <div>
            {i === 0 && <SectionLabel pal={pal}>Education</SectionLabel>}
            <div style={{ fontSize: 14, fontWeight: 600, color: pal.text }}>{edu.degree || 'Degree Name'}</div>
            <div style={{ fontSize: 12.5, fontWeight: 500, color: pal.accent, margin: '2px 0 2px', overflowWrap: 'anywhere' }}>
              {edu.institution}{edu.field ? `, ${edu.field}` : ''}
            </div>
            <div style={{ fontSize: 12, color: pal.sub }}>
              {[edu.endDate && `Graduated ${edu.endDate}`, edu.description].filter(Boolean).join(' · ')}
            </div>
          </div>
        ),
      })
    })
    if (hasCerts) {
      blocks.push({
        key: 'certifications',
        gapAfter: SECTION_GAP,
        node: (
          <div>
            {data.education.length === 0 && <SectionLabel pal={pal}>Education</SectionLabel>}
            <div style={{ fontSize: 9.5, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: pal.sub, marginBottom: 4 }}>
              Certifications
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${data.certificationColumns ?? 2}, minmax(0, 1fr))`,
                gap: '6px 16px',
                fontSize: 13,
                color: pal.text,
                lineHeight: 1.6,
                overflowWrap: 'anywhere',
                whiteSpace: 'pre-wrap',
              }}
            >
              {data.certifications!.map((c) => (
                <div key={c.id}>
                  <RichTextContent value={c.name} defaultBold />
                  {[c.issuer, c.year && `(${c.year})`].filter(Boolean).length > 0 && (
                    <> - {[c.issuer, c.year && `(${c.year})`].filter(Boolean).join(' - ')}</>
                  )}
                </div>
              ))}
            </div>
          </div>
        ),
      })
    }
  }

  const additionalCells = [
    data.languages && data.languages.length > 0 && {
      label: 'Languages',
      value: data.languages
        .map((l) => (l.level ? `${l.name} (${l.level})` : l.name))
        .join(data.languageLayout === 'column' ? '\n' : ' · '),
    },
    data.volunteering && { label: 'Volunteering', value: data.volunteering },
  ].filter(Boolean) as { label: string; value: string }[]

  if (additionalCells.length > 0) {
    blocks.push({
      key: 'additional',
      node: (
        <div>
          <SectionLabel pal={pal}>Additional</SectionLabel>
          <div style={{ display: 'grid', gridTemplateColumns: additionalCells.length > 1 ? '1fr 1fr' : '1fr', gap: '14px 40px' }}>
            {additionalCells.map((c, i) => (
              <div key={i}>
                <div style={{ fontSize: 9.5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', color: pal.sub, marginBottom: 3 }}>
                  {c.label}
                </div>
                <div style={{ fontSize: 13, color: pal.text, lineHeight: 1.6, overflowWrap: 'anywhere', whiteSpace: 'pre-wrap' }}>{c.value}</div>
              </div>
            ))}
          </div>
        </div>
      ),
    })
  }

  return blocks
}

export function usePreferredShortCVPages(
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
    const pageStyle: React.CSSProperties = { background: pal.paper, fontFamily: SANS, fontSize: 14, lineHeight: 1.6, height: '100%', boxSizing: 'border-box' }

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

    // Gap rendered between the header and the first section on page 1. Kept
    // small (not a full SECTION_GAP) so page 1 keeps as much usable height as
    // possible - the header's own bottom rule already separates it visually.
    const HEADER_GAP = 12

    const headerHeight = heights[0]
    const flowBlocks = blocks.slice(1)
    // Each flow height carries the gap that FOLLOWS it. The gap after whatever
    // block ends up last on a page is stripped back out at render time (see
    // `isLastOnPage` below), so no dead space is left at the bottom of a page.
    const flowHeights = heights.slice(1).map((h, i) => h + (i < flowBlocks.length - 1 ? (flowBlocks[i].gapAfter ?? SECTION_GAP) : 0))

    const firstBudget = TOTAL_CONTENT_HEIGHT_PX - headerHeight - HEADER_GAP
    const restBudget = showContinuationHeader ? TOTAL_CONTENT_HEIGHT_PX - CONTINUATION_HEADER_H : TOTAL_CONTENT_HEIGHT_PX - SECTION_GAP

    const grouped = packIntoPages(flowHeights, (pageIdx) => (pageIdx === 0 ? firstBudget : restBudget))

    return grouped.map((indices, pageIdx) => (
      <A4Page key={pageIdx}>
        <div style={{ ...pageStyle, padding: `${PAD_TOP}px ${PAD_X}px ${PAD_BOTTOM}px` }}>
          {pageIdx === 0 ? (
            <div style={{ marginBottom: HEADER_GAP }}>{blocks[0].node}</div>
          ) : (
            showContinuationHeader ? (
              <ContinuationHeader name={continuationName || data.personal.name} text={continuationText} showLine={showContinuationLine} pal={pal} />
            ) : null
          )}
          {indices.map((idx, j) => {
            const isLastOnPage = j === indices.length - 1
            return (
              <div key={flowBlocks[idx].key} style={{ marginBottom: isLastOnPage ? 0 : (flowBlocks[idx].gapAfter ?? SECTION_GAP) }}>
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
