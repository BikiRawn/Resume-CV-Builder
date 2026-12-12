import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import type { ResumeData, SkillEntry } from '../../data/types'
import { A4Page } from '../preview/A4Page'
import type { FlowBlock } from '../preview/pagination'
import { MM_TO_PX, PAGE_H_MM, PAGE_W_MM } from '../preview/constants'
import { RichTextContent } from '../ui/RichText'

// "Test: Preferred Raw Resume" - a faithful port of the reference
// resume.html: an EB Garamond serif, single-column document with a centred
// name, ruled small-caps section titles, and tight bullet lists. Content
// flows across as many A4 pages as it needs, with a "continued" header on
// each subsequent page. `buildRawLatex` still exports the equivalent LaTeX.

function esc(input?: string): string {
  return (input ?? '')
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/([&%$#_{}])/g, '\\$1')
    .replace(/~/g, '\\textasciitilde{}')
    .replace(/\^/g, '\\textasciicircum{}')
}

function richTextToLatex(input?: string): string {
  if (!input) return ''
  if (!input.includes('<')) return esc(input).replace(/\r?\n/g, ' \\\\\\\\ ')
  const template = document.createElement('template')
  template.innerHTML = input

  const convert = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) return esc(node.textContent ?? '')
    if (node.nodeType !== Node.ELEMENT_NODE) return ''
    const element = node as HTMLElement
    const children = Array.from(element.childNodes).map(convert).join('')
    switch (element.tagName) {
      case 'B':
      case 'STRONG':
        return `\\textbf{${children}}`
      case 'I':
      case 'EM':
        return `\\textit{${children}}`
      case 'U':
        return `\\underline{${children}}`
      case 'A': {
        const href = element.getAttribute('href')?.trim() ?? ''
        return /^(https?:\/\/|mailto:)/i.test(href) ? `\\href{${esc(href)}}{${children}}` : children
      }
      case 'BR':
        return ' \\\\\\\\ '
      case 'LI':
        return `\\item ${children}\n`
      case 'UL':
        return `\\begin{itemize}[leftmargin=*]\n${children}\\end{itemize}`
      case 'OL':
        return `\\begin{enumerate}[leftmargin=*]\n${children}\\end{enumerate}`
      default:
        return children
    }
  }

  return Array.from(template.content.childNodes).map(convert).join('').replace(/\r?\n/g, ' ')
}

function url(raw: string): string {
  const t = raw.trim()
  if (/^https?:\/\//i.test(t)) return t
  if (t.includes('@')) return `mailto:${t}`
  return `https://${t}`
}

function link(raw?: string): string | null {
  const t = (raw ?? '').trim()
  if (!t) return null
  return `\\href{${url(t)}}{${esc(t)}}`
}

function groupSkills(skills: SkillEntry[]): { category: string; names: string }[] {
  const order: string[] = []
  const byCat = new Map<string, string[]>()
  for (const s of skills) {
    if (!s.name?.trim()) continue
    const cat = s.category?.trim() || 'Skills'
    if (!byCat.has(cat)) {
      byCat.set(cat, [])
      order.push(cat)
    }
    byCat.get(cat)!.push(s.name.trim())
  }
  return order.map((category) => ({ category, names: byCat.get(category)!.join(', ') }))
}

/**
 * Generates the resume as LaTeX source, following the structure of the
 * reference one-page ML/AI Engineer resume: a centred name with a single
 * clickable contact line, then ruled small-caps sections - Summary,
 * Education, Technical Skills, Experience, Projects, Certifications - with
 * bold left / right-aligned meta headings and tight bullet lists.
 */
export function buildRawLatex(data: ResumeData): string {
  const { personal } = data
  const L: string[] = []

  // ── Preamble ─────────────────────────────────────────────────────────
  L.push('%% One-page ATS-friendly ML/AI Engineer resume - compiles on Overleaf (pdfLaTeX)')
  L.push('\\documentclass[a4paper,10pt]{article}')
  L.push('\\usepackage[T1]{fontenc}')
  L.push('\\usepackage[utf8]{inputenc}')
  L.push('\\usepackage[margin=1.4cm]{geometry}')
  L.push('\\usepackage{enumitem}')
  L.push('\\usepackage{titlesec}')
  L.push('\\usepackage[hidelinks]{hyperref}')
  L.push('\\usepackage{parskip}')
  L.push('\\usepackage{multicol}')
  L.push('\\pagestyle{empty}')
  L.push('\\setlength{\\parindent}{0pt}')
  L.push('\\setlist[itemize]{leftmargin=1.2em,itemsep=1pt,topsep=1pt,parsep=0pt}')
  L.push('\\titleformat{\\section}{\\normalsize\\bfseries\\scshape}{}{0em}{}[{\\titlerule[0.6pt]}]')
  L.push('\\titlespacing{\\section}{0pt}{10pt}{5pt}')
  L.push('% \\meta{left}{right}: a bold entry heading with right-aligned date/detail')
  L.push('\\newcommand{\\meta}[2]{\\textbf{#1}\\hfill #2\\par}')
  L.push('\\newcommand{\\subline}[1]{\\textit{#1}\\par}')
  L.push('')
  L.push('\\begin{document}')
  L.push('')

  // ── Header ───────────────────────────────────────────────────────────
  L.push('\\begin{center}')
  L.push(`  {\\Huge ${esc(personal.name) || 'Your Name'}}\\\\[3pt]`)
  if (personal.title) L.push(`  {\\normalsize ${esc(personal.title)}}\\\\[4pt]`)
  const contacts = [
    link(personal.email),
    personal.phone ? esc(personal.phone) : null,
    link(personal.linkedin),
    link(personal.github),
    link(personal.website),
    personal.location ? esc(personal.location) : null,
  ].filter(Boolean) as string[]
  if (contacts.length) L.push(`  {\\small ${contacts.join(' $|$ ')}}`)
  L.push('\\end{center}')
  L.push('')

  // ── Summary ──────────────────────────────────────────────────────────
  if (data.summary?.trim()) {
    L.push('\\section{Summary}')
    L.push(esc(data.summary.trim()))
    L.push('')
  }

  // ── Education ────────────────────────────────────────────────────────
  const edu = data.education.filter((e) => e.institution || e.degree)
  if (edu.length) {
    L.push('\\section{Education}')
    edu.forEach((e, i) => {
      const date = e.endDate || e.startDate
      L.push(`\\meta{${esc(e.degree) || 'Degree'}${e.field ? ` (${esc(e.field)})` : ''}}{${esc(date)}}`)
      const sub = [esc(e.institution), esc(e.description)].filter(Boolean).join(' $|$ ')
      if (sub) L.push(`\\subline{${sub}}`)
      if (i < edu.length - 1) L.push('\\smallskip')
    })
    L.push('')
  }

  // ── Technical Skills ─────────────────────────────────────────────────
  const groups = groupSkills(data.skills)
  if (groups.length) {
    L.push('\\section{Technical Skills}')
    L.push('\\begin{itemize}')
    groups.forEach((g) => {
      L.push(`  \\item \\textbf{${esc(g.category)}:} ${esc(g.names)}`)
    })
    L.push('\\end{itemize}')
    L.push('')
  }

  // ── Experience ───────────────────────────────────────────────────────
  const exp = data.experience.filter((e) => e.company || e.position)
  if (exp.length) {
    L.push('\\section{Experience}')
    exp.forEach((job, i) => {
      const dates = [job.startDate, job.current ? 'Present' : job.endDate].filter(Boolean).join(' -- ')
      L.push(`\\meta{${esc(job.position) || 'Role'}}{${esc(dates)}}`)
      const sub = [esc(job.company), esc(job.location)].filter(Boolean).join(', ')
      if (sub) L.push(`\\subline{${sub}}`)
      if (job.description?.trim()) L.push(esc(job.description.trim()) + '\\par')
      const hs = job.highlights.filter((h) => h.trim())
      if (hs.length) {
        L.push('\\begin{itemize}')
        hs.forEach((h) => L.push(`  \\item ${esc(h.trim())}`))
        L.push('\\end{itemize}')
      }
      if (i < exp.length - 1) L.push('\\smallskip')
    })
    L.push('')
  }

  // ── Projects ─────────────────────────────────────────────────────────
  const projects = (data.projects ?? []).filter((p) => p.name?.trim())
  if (projects.length) {
    L.push('\\section{Projects}')
    projects.forEach((p, i) => {
      const name = p.url?.trim() ? `\\href{${url(p.url)}}{${esc(p.name)}}` : esc(p.name)
      L.push(`\\meta{${name}}{${p.technologies?.trim() ? `\\textit{${esc(p.technologies.trim())}}` : ''}}`)
      if (p.description?.trim()) {
        L.push('\\begin{itemize}')
        L.push(`  \\item ${esc(p.description.trim())}`)
        L.push('\\end{itemize}')
      }
      if (i < projects.length - 1) L.push('\\smallskip')
    })
    L.push('')
  }

  // ── Certifications ───────────────────────────────────────────────────
  const certs = (data.certifications ?? []).filter((c) => c.name?.trim())
  if (certs.length) {
    L.push('\\section{Certifications}')
    if ((data.certificationColumns ?? 2) === 2) L.push('\\begin{multicols}{2}')
    L.push('\\begin{itemize}[leftmargin=*]')
    certs.forEach((c) => {
      const tail = [esc(c.issuer), esc(c.year)].filter(Boolean).join(', ')
      const latexName = richTextToLatex(c.name)
      L.push(`  \\item \\textbf{${latexName}}${tail ? ` - ${tail}` : ''}`)
    })
    L.push('\\end{itemize}')
    if ((data.certificationColumns ?? 2) === 2) L.push('\\end{multicols}')
    L.push('')
  }

  L.push('\\end{document}')
  return L.join('\n')
}

/* ─────────────────────  FORMATTED DOCUMENT (resume.html port)  ───────────────────── */

const C = { ink: '#1A1A2E', body: '#1E1E1E', sub: '#555555', rule: '#B0B0B0', surface: '#FFFFFF' }
const FONT = "'EB Garamond', Georgia, 'Times New Roman', serif"
const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&display=swap'

const PAD_X = 58
const PAD_TOP = 53
const PAD_BOTTOM = 53
// Total vertical footprint of the "continued" header on pages 2+, including
// the whitespace under its rule - ContinuationHeader renders to exactly this.
const CONTINUATION_HEADER_H = 41
const SECTION_GAP = 11
const ENTRY_GAP = 6.5

// The measurement container and the real page share this exact geometry: the
// A4 content box is the page width minus the horizontal padding, and the
// usable height is the page height minus top+bottom padding. getBoundingClientRect
// returns CSS px, and 1 CSS mm === 96/25.4 px, which is MM_TO_PX.
const CONTENT_WIDTH_PX = PAGE_W_MM * MM_TO_PX - PAD_X * 2
const TOTAL_CONTENT_HEIGHT_PX = PAGE_H_MM * MM_TO_PX - PAD_TOP - PAD_BOTTOM

function webUrl(raw: string): string {
  const t = raw.trim()
  if (/^https?:\/\//i.test(t)) return t
  if (t.includes('@')) return `mailto:${t}`
  return `https://${t}`
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        fontSize: 9.5,
        fontWeight: 700,
        letterSpacing: '0.13em',
        textTransform: 'uppercase',
        color: C.ink,
        paddingBottom: 2.5,
        borderBottom: `0.75px solid ${C.rule}`,
        marginBottom: 5.5,
      }}
    >
      {children}
    </div>
  )
}

const bulletUl: CSSProperties = { listStyleType: 'disc', paddingLeft: 17, margin: 0 }
const bulletLi: CSSProperties = { fontSize: 12.5, lineHeight: 1.52, marginBottom: 1, color: C.body }

function HeaderBlock({ data }: { data: ResumeData }) {
  const { personal } = data
  const items = [
    personal.email && { text: personal.email, href: webUrl(personal.email) },
    personal.phone && { text: personal.phone },
    personal.linkedin && { text: personal.linkedin, href: webUrl(personal.linkedin) },
    personal.github && { text: personal.github, href: webUrl(personal.github) },
    personal.website && { text: personal.website, href: webUrl(personal.website) },
    personal.location && { text: personal.location },
  ].filter(Boolean) as { text: string; href?: string }[]

  return (
    <div style={{ textAlign: 'center' }}>
      <link rel="stylesheet" href={FONT_HREF} />
      <div style={{ fontSize: 26, fontWeight: 700, color: C.ink, letterSpacing: '0.015em', lineHeight: 1.15, marginBottom: 5 }}>
        {personal.name || 'Your Name'}
      </div>
      {personal.title && <div style={{ fontSize: 12.5, color: C.sub, marginBottom: 4 }}>{personal.title}</div>}
      {items.length > 0 && (
        <div style={{ fontSize: 12.5, color: C.body, lineHeight: 1.6 }}>
          {items.map((it, i) => (
            <span key={i}>
              {i > 0 && <span style={{ margin: '0 7px', color: C.rule }}>|</span>}
              {it.href ? (
                <a href={it.href} target="_blank" rel="noopener" style={{ color: C.body, textDecoration: 'none' }}>
                  {it.text}
                </a>
              ) : (
                it.text
              )}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

function ContinuationHeader({ name, text, showLine }: { name: string; text: string; showLine: boolean }) {
  // Fixed box of exactly CONTINUATION_HEADER_H: the rule + label sit at the
  // top, the remaining height is the gap before the continued content. No
  // outer margin, so the rendered footprint matches the budget calculation.
  return (
    <div style={{ height: CONTINUATION_HEADER_H, boxSizing: 'border-box' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          paddingBottom: 6,
          borderBottom: showLine ? `1px solid ${C.rule}` : 'none',
        }}
      >
        <span style={{ fontSize: 12, fontWeight: 700, color: C.body }}>{name || 'Your Name'}</span>
        <span style={{ fontSize: 11, color: C.sub, fontStyle: 'italic' }}>{text || ''}</span>
      </div>
    </div>
  )
}

function EntryHeading({ title, right, section }: { title: ReactNode; right?: string; section?: string }) {
  return (
    <>
      {section && <SectionTitle>{section}</SectionTitle>}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: C.body, flex: 1 }}>{title}</div>
        {right && <div style={{ fontSize: 12, color: C.sub, fontStyle: 'italic', whiteSpace: 'nowrap' }}>{right}</div>}
      </div>
    </>
  )
}

function buildBlocks(data: ResumeData): FlowBlock[] {
  const blocks: FlowBlock[] = [{ key: 'header', node: <HeaderBlock data={data} />, gapAfter: 9 }]

  if (data.summary?.trim()) {
    blocks.push({
      key: 'summary',
      node: (
        <div>
          <SectionTitle>Summary</SectionTitle>
          <p style={{ fontSize: 12.5, lineHeight: 1.55, color: C.body }}>{data.summary.trim()}</p>
        </div>
      ),
    })
  }

  const edu = data.education.filter((e) => e.institution || e.degree)
  edu.forEach((e, i) => {
    const detail = [e.institution, e.description].filter(Boolean)
    blocks.push({
      key: `edu-${e.id}`,
      gapAfter: i < edu.length - 1 ? ENTRY_GAP : SECTION_GAP,
      node: (
        <div>
          <EntryHeading
            section={i === 0 ? 'Education' : undefined}
            title={`${e.degree || 'Degree'}${e.field ? ` (${e.field})` : ''}`}
            right={e.endDate || e.startDate || undefined}
          />
          {detail.length > 0 && (
            <div style={{ fontSize: 12, color: C.sub, fontStyle: 'italic', marginTop: 1.5 }}>
              {detail.map((d, di) => (
                <span key={di}>
                  {di > 0 && <span style={{ margin: '0 6px', color: C.rule }}>|</span>}
                  {d}
                </span>
              ))}
            </div>
          )}
        </div>
      ),
    })
  })

  const groups = groupSkills(data.skills)
  if (groups.length) {
    blocks.push({
      key: 'skills',
      node: (
        <div>
          <SectionTitle>Technical Skills</SectionTitle>
          <ul style={bulletUl}>
            {groups.map((g) => (
              <li key={g.category} style={{ ...bulletLi, lineHeight: 1.56, marginBottom: 0.5 }}>
                <strong style={{ fontWeight: 600 }}>{g.category}:</strong> {g.names}
              </li>
            ))}
          </ul>
        </div>
      ),
    })
  }

  // Experience / Projects entries are emitted as fine-grained flow blocks - a
  // "head" block (section title + heading + meta + description + first bullet)
  // followed by one block per remaining bullet - so a tall entry fills the
  // space left on the current page and only spills its overflow onto the next
  // one, instead of jumping whole and leaving a blank gap behind it.
  const pushEntry = (
    keyBase: string,
    isLastEntry: boolean,
    section: string | undefined,
    heading: ReactNode,
    right: string | undefined,
    meta: ReactNode,
    description: string | undefined,
    bullets: string[],
  ) => {
    const tailGap = isLastEntry ? SECTION_GAP : ENTRY_GAP
    const [first, ...rest] = bullets
    blocks.push({
      key: `${keyBase}-head`,
      gapAfter: rest.length > 0 ? 0 : tailGap,
      node: (
        <div>
          <EntryHeading section={section} title={heading} right={right} />
          {meta}
          {description && <p style={{ fontSize: 12.5, lineHeight: 1.52, color: C.body, marginBottom: 3 }}>{description}</p>}
          {first !== undefined && (
            <ul style={{ ...bulletUl, marginTop: description ? 0 : 2 }}>
              <li style={bulletLi}>{first}</li>
            </ul>
          )}
        </div>
      ),
    })
    rest.forEach((b, bi) => {
      blocks.push({
        key: `${keyBase}-b${bi}`,
        gapAfter: bi === rest.length - 1 ? tailGap : 0,
        node: (
          <ul style={bulletUl}>
            <li style={bulletLi}>{b}</li>
          </ul>
        ),
      })
    })
  }

  const exp = data.experience.filter((e) => e.company || e.position)
  exp.forEach((job, i) => {
    const org = [job.company, job.location].filter(Boolean).join(', ')
    const dur = [job.startDate, job.current ? 'Present' : job.endDate].filter(Boolean).join(' – ')
    const meta =
      org || dur ? (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, marginBottom: 3 }}>
          <div style={{ fontSize: 12, color: C.sub, fontStyle: 'italic' }}>{org}</div>
          {dur && <div style={{ fontSize: 12, color: C.sub, fontStyle: 'italic', whiteSpace: 'nowrap' }}>{dur}</div>}
        </div>
      ) : null
    pushEntry(
      `exp-${job.id}`,
      i === exp.length - 1,
      i === 0 ? 'Experience' : undefined,
      job.position || 'Role',
      undefined,
      meta,
      job.description?.trim() || undefined,
      job.highlights.filter((h) => h.trim()).map((h) => h.trim()),
    )
  })

  const projects = (data.projects ?? []).filter((p) => p.name?.trim())
  projects.forEach((p, i) => {
    const lines = (p.description ?? '').split('\n').map((l) => l.trim()).filter(Boolean)
    const name = p.url?.trim() ? (
      <a href={webUrl(p.url)} target="_blank" rel="noopener" style={{ color: C.body, textDecoration: 'none' }}>
        {p.name}
      </a>
    ) : (
      p.name
    )
    pushEntry(
      `proj-${p.id}`,
      i === projects.length - 1,
      i === 0 ? 'Projects' : undefined,
      name,
      p.technologies?.trim() || undefined,
      null,
      undefined,
      lines,
    )
  })

  const certs = (data.certifications ?? []).filter((c) => c.name?.trim())
  if (certs.length) {
    blocks.push({
      key: 'certifications',
      gapAfter: 0,
      node: (
        <div>
          <SectionTitle>Certifications</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${data.certificationColumns ?? 2}, minmax(0, 1fr))`, gap: '6px 16px' }}>
            {certs.map((c) => {
              const tail = [c.issuer, c.year].filter(Boolean).join(', ')
              return (
                <div key={c.id} style={{ lineHeight: 1.6, marginBottom: 0.5 }}>
                  <RichTextContent value={c.name} defaultBold />
                  {tail ? ` - ${tail}` : ''}
                </div>
              )
            })}
          </div>
        </div>
      ),
    })
  }

  return blocks
}

// The style the real page's content box uses. The measurement container is
// given the identical typography + width so measured block heights equal the
// heights those same blocks get when painted on the A4 page.
const PAGE_CONTENT_STYLE: CSSProperties = {
  background: C.surface,
  color: C.body,
  fontFamily: FONT,
  fontSize: 12.5,
  boxSizing: 'border-box',
}

const gapAfterOf = (b: FlowBlock) => b.gapAfter ?? SECTION_GAP

/**
 * Measures every block inside a hidden container that reproduces the real
 * page's font family, font size and content width, and waits for the web
 * fonts to finish loading before reporting - so pagination is never decided
 * from fallback-font metrics.
 */
function usePageMeasuredHeights(blocks: FlowBlock[], deps: unknown[]) {
  const ref = useRef<HTMLDivElement>(null)
  const [heights, setHeights] = useState<number[]>([])
  const [fontsReady, setFontsReady] = useState(false)

  useEffect(() => {
    let alive = true
    const finish = () => {
      if (alive) setFontsReady(true)
    }
    const fs = (document as Document & { fonts?: FontFaceSet }).fonts
    if (!fs) {
      finish()
      return
    }
    Promise.all([
      fs.load("400 12.5px 'EB Garamond'"),
      fs.load("italic 400 12px 'EB Garamond'"),
      fs.load("600 9.5px 'EB Garamond'"),
      fs.load("700 13px 'EB Garamond'"),
    ])
      .catch(() => undefined)
      .then(() => fs.ready)
      .then(finish)
      .catch(finish)
    return () => {
      alive = false
    }
  }, [])

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const kids = Array.from(el.children) as HTMLElement[]
    setHeights(kids.map((k) => k.getBoundingClientRect().height))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blocks.length, fontsReady, ...deps])

  const measurer = (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        ...PAGE_CONTENT_STYLE,
        position: 'fixed',
        top: 0,
        left: -99999,
        width: CONTENT_WIDTH_PX,
        visibility: 'hidden',
        pointerEvents: 'none',
        zIndex: -1,
      }}
    >
      {blocks.map((b) => (
        <div key={b.key}>{b.node}</div>
      ))}
    </div>
  )

  const ready = fontsReady && heights.length === blocks.length && blocks.length > 0
  return { heights, measurer, ready }
}

/**
 * Greedy pagination against real measured heights. `bare[i]` is block i's own
 * rendered height (no gap); `lead(i)` is the gap that sits *before* block i
 * when it follows another block on the same page. A block moves to the next
 * page only when `used + (its height + its leading gap) > budget` - i.e. it
 * genuinely does not fit the remaining usable height.
 */
function paginate(bare: number[], lead: (i: number) => number, budgetFor: (page: number) => number): number[][] {
  if (bare.length === 0) return [[]]
  const pages: number[][] = [[]]
  let used = 0
  for (let i = 0; i < bare.length; i++) {
    const page = pages.length - 1
    const first = pages[page].length === 0
    const add = bare[i] + (first ? 0 : lead(i))
    if (!first && used + add > budgetFor(page)) {
      pages.push([i])
      used = bare[i]
    } else {
      pages[page].push(i)
      used += add
    }
  }
  return pages
}

export function useRawResumePages(data: ResumeData, showContinuationHeader = true, continuationName = '', continuationText = 'continued', showContinuationLine = true): { pages: ReactNode[]; measurer: ReactNode } {
  const blocks = useMemo(() => buildBlocks(data), [data])
  const { heights, measurer, ready } = usePageMeasuredHeights(blocks, [data])

  const pages = useMemo(() => {
    const pagePad: CSSProperties = { ...PAGE_CONTENT_STYLE, height: '100%', padding: `${PAD_TOP}px ${PAD_X}px ${PAD_BOTTOM}px` }
    const headerGap = gapAfterOf(blocks[0])

    if (!ready) {
      return [
        <A4Page key="p0">
          <div style={pagePad}>
            <div style={{ marginBottom: headerGap }}>{blocks[0].node}</div>
            {blocks.slice(1).map((b, i, arr) => (
              <div key={b.key} style={{ marginBottom: i < arr.length - 1 ? gapAfterOf(b) : 0 }}>{b.node}</div>
            ))}
          </div>
        </A4Page>,
      ]
    }

    const flowBlocks = blocks.slice(1)
    const bareHeights = heights.slice(1) // block i's own painted height, no gap
    // The gap before flow block i (only applies when i follows another block
    // on the same page). Defined by the *previous* block's gapAfter.
    const leadGap = (i: number) => (i > 0 ? gapAfterOf(flowBlocks[i - 1]) : 0)

    const firstBudget = TOTAL_CONTENT_HEIGHT_PX - heights[0] - headerGap
    const restBudget = TOTAL_CONTENT_HEIGHT_PX - CONTINUATION_HEADER_H

    const grouped = paginate(bareHeights, leadGap, (page) => (page === 0 ? firstBudget : restBudget))

    return grouped.map((indices, pageIdx) => (
      <A4Page key={pageIdx}>
        <div style={pagePad}>
          {pageIdx === 0 ? (
            <div style={{ marginBottom: headerGap }}>{blocks[0].node}</div>
          ) : (
            showContinuationHeader ? (
              <ContinuationHeader name={continuationName || data.personal.name} text={continuationText} showLine={showContinuationLine} />
            ) : null
          )}
          {indices.map((idx, j) => (
            <div key={flowBlocks[idx].key} style={{ marginTop: j === 0 ? 0 : leadGap(idx) }}>
              {flowBlocks[idx].node}
            </div>
          ))}
        </div>
      </A4Page>
    ))
  }, [ready, heights, blocks, data.personal.name])

  return { pages, measurer }
}
