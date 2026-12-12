import { useMemo } from 'react'
import type { ReactNode } from 'react'
import type { ResumeData, SkillEntry } from '../../data/types'
import { A4Page } from '../preview/A4Page'
import { useMeasuredHeights, packIntoPages, type FlowBlock } from '../preview/pagination'
import { MM_TO_PX, PAGE_H_MM, PAGE_W_MM } from '../preview/constants'
import {
  PhoneIcon, EmailIcon, LocationIcon, LinkedInIcon, CheckCircleIcon, PersonIcon,
  PersonOutlineIcon, StrengthIcon, LaptopIcon, BriefcaseIcon, EducationIcon, TargetIcon,
  CalendarIcon, GenderIcon, FlagIcon, GlobeIcon, CertIcon, FolderIcon, GithubIcon,
} from './icons'
import { RichTextContent, RichTextLink, toExternalUrl } from '../ui/RichText'

const NAVY = '#0f1f3d'
const BLUE = '#2e6be6'
const SIDEBAR_TEXT = '#ccd9f0'

const ASIDE_WIDTH_PCT = 0.3
const ASIDE_PAD_X = 24
const ASIDE_PAD_TOP = 28
const ASIDE_PAD_BOTTOM = 24
const MAIN_PAD_X = 32
const MAIN_PAD_TOP = 28
const MAIN_PAD_BOTTOM = 24
const CONTINUATION_HEADER_H = 40

const PAGE_WIDTH_PX = PAGE_W_MM * MM_TO_PX
const ASIDE_WIDTH_PX = PAGE_WIDTH_PX * ASIDE_WIDTH_PCT
const MAIN_WIDTH_PX = PAGE_WIDTH_PX - ASIDE_WIDTH_PX
const ASIDE_CONTENT_WIDTH_PX = ASIDE_WIDTH_PX - ASIDE_PAD_X * 2
const MAIN_CONTENT_WIDTH_PX = MAIN_WIDTH_PX - MAIN_PAD_X * 2
const TOTAL_HEIGHT_PX = PAGE_H_MM * MM_TO_PX
const ASIDE_TOTAL_CONTENT_H = TOTAL_HEIGHT_PX - ASIDE_PAD_TOP - ASIDE_PAD_BOTTOM
const MAIN_TOTAL_CONTENT_H = TOTAL_HEIGHT_PX - MAIN_PAD_TOP - MAIN_PAD_BOTTOM

function SidebarHeading({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ color: 'white', flexShrink: 0 }}>{icon}</span>
      <span style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.03em', color: 'white', whiteSpace: 'nowrap' }}>
        {label}
      </span>
    </div>
  )
}

function SectionHeading({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingBottom: 4, borderBottom: '1px solid #d1d5db' }}>
      <span style={{ color: NAVY }}>{icon}</span>
      <span style={{ fontSize: 13, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em', color: NAVY }}>{label}</span>
    </div>
  )
}

function AsideHeaderBlock({ data, nameLayout }: { data: ResumeData; nameLayout: 'single' | 'stacked' }) {
  const { personal } = data
  const [first, ...rest] = (personal.name || 'Your Name').split(' ')
  const stackedName = nameLayout === 'stacked' && Boolean(personal.photo) && rest.length > 0
  return (
    <div>
      <div style={{ width: 180, height: 180, background: '#d0d8e4', borderRadius: 12, margin: '0 0 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        {personal.photo ? (
          <img src={personal.photo} alt={personal.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <svg viewBox="0 0 80 80" width={64} height={64} fill="#9aa8bb">
            <circle cx="40" cy="28" r="18" /><ellipse cx="40" cy="68" rx="28" ry="20" />
          </svg>
        )}
      </div>
      <h1 style={{ fontSize: 26, fontWeight: 900, textTransform: 'uppercase', lineHeight: 1.05, letterSpacing: '-0.01em', margin: 0, color: 'white' }}>
        {stackedName ? <><span style={{ display: 'block' }}>{first}</span><span style={{ display: 'block' }}>{rest.join(' ')}</span></> : personal.name || 'Your Name'}
      </h1>
      {personal.title && (
        <p style={{ marginTop: 8, fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#7eb3ff' }}>
          {personal.title}
        </p>
      )}
    </div>
  )
}

const SECTION_GAP = 20
const ITEM_GAP = 10

/** An aside item block, tagged with which section it belongs to and its
 * position within that section - so the page renderer can tell whether a
 * page starts mid-list (item index > 0) and, if so, repeat a small "label
 * (cont'd)" heading rather than showing orphaned items with no context. */
interface AsideItemBlock extends FlowBlock {
  sectionLabel: string
  itemIndex: number
}

/**
 * Turns one sidebar list section (a heading + N items) into one FlowBlock
 * per item, instead of one block for the whole section. That way, if a 6th
 * skill (or strength, cert, project…) tips the section over the remaining
 * space on a page, only the overflowing items move to the next page -
 * the section itself never jumps as a single all-or-nothing unit.
 */
function buildListSectionBlocks<T>(
  keyPrefix: string,
  label: string,
  heading: ReactNode,
  items: T[],
  renderItem: (item: T, index: number) => ReactNode,
  isLastSection: boolean,
): AsideItemBlock[] {
  return items.map((item, i) => {
    const isFirst = i === 0
    const isLast = i === items.length - 1
    const body = (
      <>
        {isFirst && heading}
        <div style={isFirst ? { marginTop: 12 } : undefined}>{renderItem(item, i)}</div>
      </>
    )
    return {
      key: `${keyPrefix}-${i}`,
      sectionLabel: label,
      itemIndex: i,
      node:
        isLast && !isLastSection ? (
          <div style={{ paddingBottom: SECTION_GAP, borderBottom: '1px solid #ffffff22' }}>{body}</div>
        ) : (
          body
        ),
      gapAfter: isLast ? SECTION_GAP : ITEM_GAP,
    }
  })
}

/** When any skill has a category set, group all skills into labeled rows
 * ("Languages: Go, Python, ...") instead of individual proficiency bars -
 * matching a categorized-skills resume layout. Uncategorized skills fall
 * back under "Other". */
function groupSkillsByCategory(skills: SkillEntry[]): { category: string; names: string }[] {
  const order: string[] = []
  const byCategory = new Map<string, string[]>()
  for (const s of skills) {
    const cat = s.category?.trim() || 'Other'
    if (!byCategory.has(cat)) {
      byCategory.set(cat, [])
      order.push(cat)
    }
    byCategory.get(cat)!.push(s.name)
  }
  return order.map((category) => ({ category, names: byCategory.get(category)!.join(', ') }))
}

function buildAsideBlocks(data: ResumeData, nameLayout: 'single' | 'stacked'): FlowBlock[] {
  const { personal } = data

  const contactItems = [
    personal.phone && { icon: <PhoneIcon size={13} />, text: personal.phone },
    personal.email && { icon: <EmailIcon size={13} />, text: personal.email },
    personal.location && { icon: <LocationIcon size={13} />, text: personal.location },
    personal.linkedin && { icon: <LinkedInIcon size={13} />, text: personal.linkedin },
    personal.github && { icon: <GithubIcon size={13} />, text: personal.github },
  ].filter(Boolean) as { icon: ReactNode; text: string }[]

  const sectionKeys = [
    contactItems.length > 0 && 'contact',
    data.strengths.length > 0 && 'strengths',
    data.skills.length > 0 && 'skills',
    data.certifications && data.certifications.length > 0 && 'certifications',
    data.projects && data.projects.length > 0 && 'projects',
  ].filter(Boolean) as string[]
  const lastSectionKey = sectionKeys[sectionKeys.length - 1]

  const flowBlocks: FlowBlock[] = []

  if (contactItems.length > 0) {
    flowBlocks.push(
      ...buildListSectionBlocks(
        'contact',
        'Contact',
        <SidebarHeading icon={<PersonIcon />} label="Contact" />,
        contactItems,
        (item) => (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
            <span style={{ color: '#7eb3ff', marginTop: 1, flexShrink: 0 }}>{item.icon}</span>
            {item.text === data.personal.linkedin ? (
              <RichTextLink value={data.personal.linkedin} href={toExternalUrl(data.personal.linkedin)} style={{ fontSize: 11, color: '#111827', lineHeight: 1.3, overflowWrap: 'anywhere' }} />
            ) : item.text === data.personal.github ? (
              <RichTextLink value={data.personal.github} href={toExternalUrl(data.personal.github)} style={{ fontSize: 11, color: '#111827', lineHeight: 1.3, overflowWrap: 'anywhere' }} />
            ) : item.text === data.personal.website ? (
              <RichTextLink value={data.personal.website} href={toExternalUrl(data.personal.website)} style={{ fontSize: 11, color: '#111827', lineHeight: 1.3, overflowWrap: 'anywhere' }} />
            ) : item.text === data.personal.email ? (
              <a
                href={`mailto:${item.text}`}
                style={{ fontSize: 11, color: '#111827', lineHeight: 1.3, overflowWrap: 'anywhere', textDecoration: 'none' }}
              >
                {item.text}
              </a>
            ) : (
              <span style={{ fontSize: 11, color: item.text === data.personal.phone ? '#111827' : SIDEBAR_TEXT, lineHeight: 1.3, overflowWrap: 'anywhere' }}>{item.text}</span>
            )}
          </div>
        ),
        lastSectionKey === 'contact',
      ),
    )
  }

  if (data.strengths.length > 0) {
    flowBlocks.push(
      ...buildListSectionBlocks(
        'strengths',
        'Core Strengths',
        <SidebarHeading icon={<StrengthIcon />} label="Core Strengths" />,
        data.strengths,
        (s) => (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
            <span style={{ color: '#17a589', marginTop: 1, flexShrink: 0 }}><CheckCircleIcon size={13} /></span>
            <span style={{ fontSize: 11, color: SIDEBAR_TEXT, lineHeight: 1.3 }}>{s}</span>
          </div>
        ),
        lastSectionKey === 'strengths',
      ),
    )
  }

  if (data.skills.length > 0) {
    const hasCategories = data.skills.some((s) => s.category?.trim())
    flowBlocks.push(
      ...(hasCategories
        ? buildListSectionBlocks(
            'skills',
            'Skills Summary',
            <SidebarHeading icon={<LaptopIcon />} label="Skills Summary" />,
            groupSkillsByCategory(data.skills),
            (g) => (
              <div>
                <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#7eb3ff' }}>
                  {g.category}
                </span>
                <div style={{ fontSize: 11, color: SIDEBAR_TEXT, marginTop: 2, lineHeight: 1.4, overflowWrap: 'anywhere' }}>{g.names}</div>
              </div>
            ),
            lastSectionKey === 'skills',
          )
        : buildListSectionBlocks(
            'skills',
            'Skills Summary',
            <SidebarHeading icon={<LaptopIcon />} label="Skills Summary" />,
            data.skills,
            (s) => (
              <div>
                <span style={{ fontSize: 11, color: SIDEBAR_TEXT }}>{s.name}</span>
                <div style={{ marginTop: 4, height: 5, borderRadius: 999, background: '#ffffff22' }}>
                  <div style={{ height: '100%', borderRadius: 999, background: '#2e6be6', width: `${s.level ?? 70}%` }} />
                </div>
              </div>
            ),
            lastSectionKey === 'skills',
          )),
    )
  }

  if (data.certifications && data.certifications.length > 0) {
    flowBlocks.push(
      ...buildListSectionBlocks(
        'certifications',
        'Certifications',
        <SidebarHeading icon={<CertIcon size={15} />} label="Certifications" />,
        data.certifications,
        (c) => (
          <div style={{ fontSize: 11, color: SIDEBAR_TEXT, lineHeight: 1.35, overflowWrap: 'anywhere', whiteSpace: 'pre-wrap' }}>
            <RichTextContent value={c.name} defaultBold />
            {[c.issuer, c.year && `(${c.year})`].filter(Boolean).length > 0 && (
              <> - {[c.issuer, c.year && `(${c.year})`].filter(Boolean).join(' - ')}</>
            )}
          </div>
        ),
        lastSectionKey === 'certifications',
      ),
    )
  }

  if (data.projects && data.projects.length > 0) {
    flowBlocks.push(
      ...buildListSectionBlocks(
        'projects',
        'Project Highlights',
        <SidebarHeading icon={<FolderIcon size={15} />} label="Project Highlights" />,
        data.projects,
        (p) => (
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'white', lineHeight: 1.3 }}>{p.name}</div>
            {p.description && (
              <div style={{ fontSize: 10.5, color: SIDEBAR_TEXT, marginTop: 2, lineHeight: 1.35 }}>{p.description}</div>
            )}
          </div>
        ),
        lastSectionKey === 'projects',
      ),
    )
  }

  // The very last block overall shouldn't reserve trailing space below it.
  if (flowBlocks.length > 0) {
    flowBlocks[flowBlocks.length - 1] = { ...flowBlocks[flowBlocks.length - 1], gapAfter: 0 }
  }

  return [{ key: 'aside-header', node: <AsideHeaderBlock data={data} nameLayout={nameLayout} /> }, ...flowBlocks]
}

function buildMainBlocks(data: ResumeData): FlowBlock[] {
  const blocks: FlowBlock[] = []

  if (data.summary) {
    blocks.push({
      key: 'summary',
      node: (
        <div>
          <SectionHeading icon={<PersonOutlineIcon />} label="Professional Summary" />
          <p style={{ marginTop: 10, fontSize: 12, color: '#374151', lineHeight: 1.6, overflowWrap: 'anywhere' }}>{data.summary}</p>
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
            {i === 0 && <div style={{ marginBottom: 14 }}><SectionHeading icon={<BriefcaseIcon />} label="Work Experience" /></div>}
            <div style={{ display: 'flex', gap: 10 }}>
              <div style={{ marginTop: 4, flexShrink: 0, width: 10, height: 10, borderRadius: '50%', background: NAVY }} />
              <div style={{ flex: 1, marginBottom: i < data.experience.length - 1 ? 4 : 0 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                  <div>
                    <h3 style={{ fontSize: 12.5, fontWeight: 700, color: NAVY, textTransform: 'uppercase', margin: 0 }}>{job.company || 'Company Name'}</h3>
                    <p style={{ fontSize: 11.5, fontStyle: 'italic', color: BLUE, margin: '2px 0 0' }}>{job.position}</p>
                  </div>
                  <span style={{ flexShrink: 0, fontSize: 10.5, fontWeight: 600, color: 'white', background: NAVY, padding: '3px 8px', borderRadius: 3, whiteSpace: 'nowrap' }}>
                    {job.startDate} – {job.current ? 'Present' : job.endDate}
                  </span>
                </div>
                {job.description && <p style={{ marginTop: 4, fontSize: 11.5, color: '#4b5563' }}>{job.description}</p>}
                {job.highlights.filter((h) => h.trim()).length > 0 && (
                  <>
                    <p style={{ marginTop: 8, fontSize: 11.5, fontWeight: 600, color: BLUE }}>Key Responsibilities:</p>
                    <ul style={{ marginTop: 4, paddingLeft: 16, display: 'flex', flexDirection: 'column', gap: 3 }}>
                      {job.highlights.filter((h) => h.trim()).map((h, hi) => (
                        <li key={hi} style={{ fontSize: 11, color: '#4b5563', overflowWrap: 'anywhere' }}>{h}</li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </div>
        ),
      })
    })
  }

  const hasPersonalProfile = data.personal.dateOfBirth || data.personal.gender || data.personal.nationality || (data.languages && data.languages.length > 0)

  if (data.education.length > 0 || hasPersonalProfile) {
    blocks.push({
      key: 'edu-profile',
      node: (
        <div style={{ display: 'flex', gap: 32 }}>
          {data.education.length > 0 && (
            <div style={{ flex: 1 }}>
              <SectionHeading icon={<EducationIcon />} label="Education" />
              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {data.education.map((edu) => (
                  <div key={edu.id} style={{ display: 'flex', gap: 10 }}>
                    <div style={{ marginTop: 5, flexShrink: 0, width: 10, height: 10, borderRadius: '50%', border: `2px solid ${NAVY}` }} />
                    <div>
                      <p style={{ fontSize: 11.5, fontWeight: 700, color: NAVY, textTransform: 'uppercase', margin: 0 }}>{edu.degree || 'Degree Name'}</p>
                      <p style={{ fontSize: 11, fontStyle: 'italic', color: BLUE, margin: '2px 0 0', overflowWrap: 'anywhere' }}>{edu.institution}</p>
                      <p style={{ fontSize: 10.5, color: '#0e1117', margin: '2px 0 0' }}>
                        {edu.startDate ? `${edu.startDate} – ${edu.endDate}` : edu.endDate}
                      </p>
                      {edu.description && (
                        <p style={{ fontSize: 10.5, color: '#0e1117', margin: '2px 0 0', overflowWrap: 'anywhere' }}>{edu.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {hasPersonalProfile && (
            <div style={{ flex: 1 }}>
              <SectionHeading icon={<PersonOutlineIcon />} label="Personal Profile" />
              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {data.personal.dateOfBirth && (
                  <ProfileRow icon={<CalendarIcon />} label="Date of Birth" value={data.personal.dateOfBirth} />
                )}
                {data.personal.gender && <ProfileRow icon={<GenderIcon />} label="Gender" value={data.personal.gender} />}
                {data.personal.nationality && <ProfileRow icon={<FlagIcon />} label="Nationality" value={data.personal.nationality} />}
                {data.languages && data.languages.length > 0 && (
                  <ProfileRow
                    icon={<GlobeIcon size={14} />}
                    label="Languages"
                    value={data.languages
                      .map((l) => (l.level ? `${l.name} (${l.level})` : l.name))
                      .join(data.languageLayout === 'column' ? '\n' : ' · ')}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      ),
    })
  }

  if (data.whyMe) {
    blocks.push({
      key: 'whyme',
      node: (
        <div>
          <SectionHeading icon={<TargetIcon />} label="Why I Am the Right Choice?" />
          <p style={{ marginTop: 8, fontSize: 11.5, color: '#374151', lineHeight: 1.6, overflowWrap: 'anywhere' }}>{data.whyMe}</p>
        </div>
      ),
    })
  }

  blocks.push({
    key: 'tagline',
    node: (
      <div style={{ paddingTop: 10, borderTop: '1px solid #d1d5db', display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', color: NAVY, textTransform: 'uppercase' }}>En By Results</span>
        <span style={{ width: 4, height: 4, borderRadius: '50%', background: NAVY }} />
        <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', color: NAVY, textTransform: 'uppercase' }}>Focused on Growth</span>
      </div>
    ),
  })

  return blocks
}

function ProfileRow({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ color: NAVY, flexShrink: 0 }}>{icon}</span>
      <span style={{ fontSize: 11, color: '#4b5563', width: 84, flexShrink: 0 }}>{label}</span>
      <span style={{ fontSize: 11, color: '#9ca3af' }}>:</span>
      <span style={{ fontSize: 11, color: '#374151', overflowWrap: 'anywhere', whiteSpace: 'pre-wrap' }}>{value}</span>
    </div>
  )
}

/** Fills the same reserved header slot every continuation page has - either
 * blank (a fresh section is about to start) or, when a page picks up a
 * section mid-list, a small repeated "Section Name (cont'd)" label so those
 * items don't look orphaned. Reuses the slot's existing height budget, so
 * no extra space needs to be reserved for it. */
function AsideContinuation({ label }: { label?: string }) {
  return (
    <div style={{ height: CONTINUATION_HEADER_H, display: 'flex', alignItems: 'flex-end' }}>
      {label && (
        <span style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.03em', color: '#7eb3ff', fontStyle: 'italic' }}>
          {label} (cont'd)
        </span>
      )}
    </div>
  )
}

function MainContinuation({ name, text, showLine }: { name: string; text: string; showLine: boolean }) {
  return (
    <div style={{ height: CONTINUATION_HEADER_H, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: showLine ? `2px solid ${NAVY}` : 'none', marginBottom: 16 }}>
      <span style={{ fontSize: 12, fontWeight: 800, color: NAVY, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{name || 'Your Name'}</span>
      <span style={{ fontSize: 11, color: '#9ca3af', fontStyle: 'italic' }}>{text || ''}</span>
    </div>
  )
}

export function useResumePages(data: ResumeData, showContinuationHeader = true, nameLayout: 'single' | 'stacked' = 'single', continuationName = '', continuationText = 'continued', showContinuationLine = true): { pages: ReactNode[]; measurer: ReactNode } {
  const asideBlocks = useMemo(() => buildAsideBlocks(data, nameLayout), [data, nameLayout])
  const mainBlocks = useMemo(() => buildMainBlocks(data), [data])

  const asideMeasured = useMeasuredHeights(asideBlocks, ASIDE_CONTENT_WIDTH_PX, [data])
  const mainMeasured = useMeasuredHeights(mainBlocks, MAIN_CONTENT_WIDTH_PX, [data])

  const result = useMemo(() => {
    const ready = asideMeasured.ready && mainMeasured.ready
    if (!ready) {
      return [
        <A4Page key="p0">
          <div style={{ display: 'flex', height: '100%' }}>
            <div style={{ width: `${ASIDE_WIDTH_PCT * 100}%`, background: NAVY, padding: `${ASIDE_PAD_TOP}px ${ASIDE_PAD_X}px` }} />
            <div style={{ flex: 1, padding: `${MAIN_PAD_TOP}px ${MAIN_PAD_X}px` }} />
          </div>
        </A4Page>,
      ]
    }

    const asideHeaderH = asideMeasured.heights[0]
    const asideFlow = asideBlocks.slice(1) as AsideItemBlock[]
    const asideFlowHeights = asideMeasured.heights.slice(1).map((h, i) => h + (asideFlow[i].gapAfter ?? SECTION_GAP))
    const asideFirstBudget = ASIDE_TOTAL_CONTENT_H - asideHeaderH - 16
    const asideRestBudget = ASIDE_TOTAL_CONTENT_H - CONTINUATION_HEADER_H
    const asidePages = packIntoPages(asideFlowHeights, (idx) => (idx === 0 ? asideFirstBudget : asideRestBudget))

    const mainFlowHeights = mainMeasured.heights.map((h, i) => h + (i < mainBlocks.length - 1 ? 20 : 0))
    const mainFirstBudget = MAIN_TOTAL_CONTENT_H
    const mainRestBudget = showContinuationHeader ? MAIN_TOTAL_CONTENT_H - CONTINUATION_HEADER_H : MAIN_TOTAL_CONTENT_H
    const mainPages = packIntoPages(mainFlowHeights, (idx) => (idx === 0 ? mainFirstBudget : mainRestBudget))

    const pageCount = Math.max(asidePages.length, mainPages.length)

    return Array.from({ length: pageCount }).map((_, pageIdx) => {
      const asideIndices = asidePages[pageIdx] ?? []
      const mainIndices = mainPages[pageIdx] ?? []
      return (
        <A4Page key={pageIdx}>
          <div style={{ display: 'flex', height: '100%' }}>
            <aside style={{ width: `${ASIDE_WIDTH_PCT * 100}%`, flexShrink: 0, background: NAVY, color: 'white', padding: `${ASIDE_PAD_TOP}px ${ASIDE_PAD_X}px`, boxSizing: 'border-box', overflow: 'hidden' }}>
              {pageIdx === 0 ? (
                <div style={{ marginBottom: 20 }}>{asideBlocks[0].node}</div>
              ) : (
                <AsideContinuation label={asideFlow[asideIndices[0]]?.itemIndex > 0 ? asideFlow[asideIndices[0]].sectionLabel : undefined} />
              )}
              {asideIndices.map((idx) => (
                <div key={asideFlow[idx].key} style={{ marginBottom: asideFlow[idx].gapAfter ?? SECTION_GAP }}>
                  {asideFlow[idx].node}
                </div>
              ))}
            </aside>
            <main style={{ flex: 1, background: 'white', padding: `${MAIN_PAD_TOP}px ${MAIN_PAD_X}px`, boxSizing: 'border-box', overflow: 'hidden' }}>
              {pageIdx > 0 && showContinuationHeader && (
                <MainContinuation name={continuationName || data.personal.name} text={continuationText} showLine={showContinuationLine} />
              )}
              {mainIndices.map((idx) => (
                <div key={mainBlocks[idx].key} style={{ marginBottom: 20 }}>{mainBlocks[idx].node}</div>
              ))}
            </main>
          </div>
        </A4Page>
      )
    })
  }, [asideMeasured.ready, asideMeasured.heights, mainMeasured.ready, mainMeasured.heights, asideBlocks, mainBlocks, data.personal.name, showContinuationHeader, continuationName, continuationText, showContinuationLine])

  return {
    pages: result,
    measurer: (
      <>
        {asideMeasured.measurer}
        {mainMeasured.measurer}
      </>
    ),
  }
}
