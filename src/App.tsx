import { useMemo, useState } from 'react'
import { ChevronDown, Lock, Moon, Sparkles, Sun } from 'lucide-react'
import { useResumeStore } from './store/useResumeStore'
import { WelcomeOverlay } from './components/WelcomeOverlay'
import { EditorPanel } from './components/editor/EditorPanel'
import { DocumentPreview } from './components/preview/DocumentPreview'
import { ZoomControls } from './components/preview/ZoomControls'
import { useCVPages } from './components/templates/CVTemplate'
import { useResumePages } from './components/templates/ResumeTemplate'
import { usePreferredCVPages } from './components/templates/PreferredCVTemplate'
import { usePreferredResumePages } from './components/templates/PreferredResumeTemplate'
import { usePreferredShortCVPages } from './components/templates/PreferredShortCVTemplate'
import { useRawResumePages } from './components/templates/RawResumeTemplate'
import {
  emptyData, datasetMinimal, datasetNormal, datasetHeavy, datasetAcademic, datasetTechResume, datasetPreferredShortCV, datasetRawMLResume, placeholderData,
} from './data/sampleData'
import type { TemplateId, ResumeData } from './data/types'

function TemplateSwitch() {
  const template = useResumeStore((s) => s.template)
  const setTemplate = useResumeStore((s) => s.setTemplate)
  const templateFamily = useResumeStore((s) => s.templateFamily)

  const options: { id: TemplateId; label: string }[] = [
    { id: 'cv', label: 'CV' },
    { id: 'resume', label: 'Resume' },
  ]

  // In the Preferred family each design is either a CV or a Resume, and the
  // LaTex Code Resume is resume-only - the inactive tab is locked in those
  // cases (switch families or load a sample to change it).
  const lockInactive = templateFamily === 'preferred' || templateFamily === 'raw'

  return (
    <div role="tablist" aria-label="Template" className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 dark:bg-gray-800">
      {options.map((opt) => {
        const active = template === opt.id
        const locked = lockInactive && !active
        return (
          <button
            key={opt.id}
            role="tab"
            aria-selected={active}
            disabled={locked}
            onClick={() => setTemplate(opt.id)}
            title={
              locked
                ? templateFamily === 'raw'
                  ? `${opt.label} is locked - the LaTex Code Resume is resume-only`
                  : `${opt.label} is locked while a Preferred ${template === 'cv' ? 'CV' : 'Resume'} is selected`
                : undefined
            }
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 ${
              active
                ? 'bg-white text-[#0d1b4b] shadow-sm dark:bg-gray-700 dark:text-white'
                : locked
                  ? 'text-gray-300 cursor-not-allowed dark:text-gray-600'
                  : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            {locked && <Lock size={10} className="inline-block mr-1 -mt-0.5" />}
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

function PreferredToggle() {
  const templateFamily = useResumeStore((s) => s.templateFamily)
  const setTemplateFamily = useResumeStore((s) => s.setTemplateFamily)
  // The Raw / LaTex Code Resume is part of the Preferred set, so the toggle
  // stays lit for it too - turning the toggle off always returns to Standard.
  const active = templateFamily !== 'standard'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={active}
      onClick={() => setTemplateFamily(active ? 'standard' : 'preferred')}
      title="A second, pixel-faithful set of CV/Resume designs - uses the same data, same CV/Resume toggle."
      className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 ${
        active
          ? 'bg-[#0d1b4b] border-[#0d1b4b] text-white dark:bg-blue-600 dark:border-blue-600'
          : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50 dark:bg-gray-900 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800'
      }`}
    >
      <Sparkles size={13} />
      Preferred C-R
    </button>
  )
}

function DataMenu() {
  const loadData = useResumeStore((s) => s.loadData)
  const templateFamily = useResumeStore((s) => s.templateFamily)
  const setTemplateFamily = useResumeStore((s) => s.setTemplateFamily)
  const setTemplate = useResumeStore((s) => s.setTemplate)
  const setPreferredCvVariant = useResumeStore((s) => s.setPreferredCvVariant)
  const [open, setOpen] = useState(false)

  // Loading a sample dataset only replaces the data - it doesn't switch
  // which template/family/variant is active. Without `context`, picking
  // "Test: Preferred Short CV" while the app is on, say, Standard CV would
  // load the data but keep showing the wrong editor fields and preview. Each
  // sample here carries the context it was written for, so selecting it
  // switches straight to the matching view.
  const options: {
    label: string
    data: ResumeData
    preferred: boolean
    raw?: boolean
    context?: { family: 'standard' | 'preferred' | 'raw'; template: TemplateId; cvVariant?: 'academic' | 'short' }
  }[] = [
    { label: 'Blank', data: emptyData, preferred: false },
    { label: 'Placeholder Example', data: placeholderData, preferred: false },
    { label: 'Test: Minimal', data: datasetMinimal, preferred: false, context: { family: 'standard', template: 'cv' } },
    { label: 'Test: Normal', data: datasetNormal, preferred: false, context: { family: 'standard', template: 'resume' } },
    { label: 'Test: Heavy', data: datasetHeavy, preferred: false, context: { family: 'standard', template: 'cv' } },
    { label: 'Test: Preferred CV', data: datasetAcademic, preferred: true, context: { family: 'preferred', template: 'cv', cvVariant: 'academic' } },
    {
      label: 'Test: Preferred Short CV',
      data: datasetPreferredShortCV,
      preferred: true,
      context: { family: 'preferred', template: 'cv', cvVariant: 'short' },
    },
    { label: 'Test: Preferred Resume', data: datasetTechResume, preferred: true, context: { family: 'preferred', template: 'resume' } },
    { label: 'Test: LaTex Code Resume', data: datasetRawMLResume, preferred: false, raw: true, context: { family: 'raw', template: 'resume' } },
  ]
  // The Preferred toggle covers both the Preferred CV/Resume designs and the
  // LaTex Code Resume, so their sample entries highlight together whenever
  // the app is in either family.
  const highlightPreferred = templateFamily !== 'standard'

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-md border border-gray-200 text-gray-600 hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
      >
        Load Sample Data <ChevronDown size={14} />
      </button>
      {open && (
        <div className="absolute right-0 mt-1 w-52 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20 dark:bg-gray-800 dark:border-gray-700">
          {options.map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => {
                loadData(opt.data)
                if (opt.context) {
                  setTemplateFamily(opt.context.family)
                  setTemplate(opt.context.template)
                  if (opt.context.cvVariant) setPreferredCvVariant(opt.context.cvVariant)
                }
                setOpen(false)
              }}
              className={`w-full text-left px-3 py-2 text-xs flex items-center gap-1.5 ${
                highlightPreferred && opt.raw
                  ? 'font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 dark:text-emerald-300 dark:bg-emerald-950/50 dark:hover:bg-emerald-950'
                  : highlightPreferred && opt.preferred
                    ? 'font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 dark:text-purple-300 dark:bg-purple-950/50 dark:hover:bg-purple-950'
                    : 'text-gray-700 hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {highlightPreferred && (opt.raw || opt.preferred) && <Sparkles size={12} className="shrink-0" />}
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function DarkModeToggle() {
  const darkMode = useResumeStore((s) => s.darkMode)
  const toggleDarkMode = useResumeStore((s) => s.toggleDarkMode)

  return (
    <button
      type="button"
      onClick={toggleDarkMode}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      className="w-8 h-8 flex items-center justify-center rounded-md border border-gray-200 text-gray-500 hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
    >
      {darkMode ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  )
}

function Header() {
  const darkMode = useResumeStore((s) => s.darkMode)

  return (
    <header
      className={`${darkMode ? 'theme-dark' : ''} print:hidden flex items-center justify-between gap-4 px-5 py-3 bg-white border-b border-gray-200 shrink-0 dark:bg-gray-900 dark:border-gray-800`}
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-md bg-[#0d1b4b] flex items-center justify-center text-white font-black text-sm">CV</div>
        <span className="font-bold text-gray-800 text-sm dark:text-gray-100">CV & Resume Maker</span>
      </div>
      <div className="flex items-center gap-2">
        <TemplateSwitch />
        <PreferredToggle />
      </div>
      <div className="flex items-center gap-2">
        <DataMenu />
        <DarkModeToggle />
        <button
          type="button"
          onClick={() => window.print()}
          className="px-4 py-1.5 text-xs font-semibold rounded-md bg-[#1a56c4] text-white hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          Export / Print PDF
        </button>
      </div>
    </header>
  )
}

function MobileViewToggle({ view, setView }: { view: 'editor' | 'preview'; setView: (v: 'editor' | 'preview') => void }) {
  const darkMode = useResumeStore((s) => s.darkMode)

  return (
    <div
      role="tablist"
      aria-label="Mobile view"
      className={`${darkMode ? 'theme-dark' : ''} lg:hidden print:hidden flex items-center gap-1 bg-gray-100 rounded-lg p-1 mx-4 my-2 shrink-0 dark:bg-gray-800`}
    >
      {(['editor', 'preview'] as const).map((v) => (
        <button
          key={v}
          role="tab"
          aria-selected={view === v}
          onClick={() => setView(v)}
          className={`flex-1 px-3.5 py-1.5 text-xs font-semibold rounded-md capitalize transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 ${
            view === v ? 'bg-white text-[#0d1b4b] shadow-sm dark:bg-gray-700 dark:text-white' : 'text-gray-500 dark:text-gray-400'
          }`}
        >
          {v}
        </button>
      ))}
    </div>
  )
}

function App() {
  const template = useResumeStore((s) => s.template)
  const templateFamily = useResumeStore((s) => s.templateFamily)
  const zoom = useResumeStore((s) => s.zoom)
  const data = useResumeStore((s) => s.data)
  const darkMode = useResumeStore((s) => s.darkMode)
  const preferredPaletteId = useResumeStore((s) => s.preferredPaletteId)
  const preferredTheme = useResumeStore((s) => s.preferredTheme)
  const preferredCvVariant = useResumeStore((s) => s.preferredCvVariant)
  const showContinuationHeader = useResumeStore((s) => s.showContinuationHeader)
  const continuationName = useResumeStore((s) => s.continuationName)
  const continuationText = useResumeStore((s) => s.continuationText)
  const showContinuationLine = useResumeStore((s) => s.showContinuationLine)
  const nameLayout = useResumeStore((s) => s.nameLayout)
  const showTopRule = useResumeStore((s) => s.showTopRule)
  const preferredResumePadding = useResumeStore((s) => s.preferredResumePadding)
  const preferredResumeSummaryLayout = useResumeStore((s) => s.preferredResumeSummaryLayout)
  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor')

  const cv = useCVPages(data, showContinuationHeader, continuationName, continuationText, showContinuationLine)
  const resume = useResumePages(data, showContinuationHeader, nameLayout, continuationName, continuationText, showContinuationLine)
  const cvPreferred = usePreferredCVPages(data, preferredTheme === 'dark', preferredPaletteId, showContinuationHeader, continuationName, continuationText, showContinuationLine)
  const shortCvPreferred = usePreferredShortCVPages(data, preferredTheme === 'dark', preferredPaletteId, showContinuationHeader, continuationName, continuationText, showContinuationLine)
  const resumePreferred = usePreferredResumePages(data, preferredTheme === 'dark', preferredPaletteId, showContinuationHeader, showTopRule, nameLayout, continuationName, continuationText, showContinuationLine, preferredResumePadding, preferredResumeSummaryLayout)
  const rawResume = useRawResumePages(data, showContinuationHeader, continuationName, continuationText, showContinuationLine)

  const pages =
    templateFamily === 'raw'
    ? rawResume.pages
    : templateFamily === 'standard'
      ? template === 'cv'
        ? cv.pages
        : resume.pages
      : template === 'cv'
        ? preferredCvVariant === 'academic'
          ? cvPreferred.pages
          : shortCvPreferred.pages
        : resumePreferred.pages
  // All five measurers stay permanently mounted (not gated by which
  // template/family/variant is active) so their useLayoutEffect always has a
  // live DOM node to measure - a conditionally mounted measurer would only
  // attach once its template becomes active, by which point its effect's
  // dependencies haven't changed and won't re-fire.
  const measurer = (
    <>
      {cv.measurer}
      {resume.measurer}
      {cvPreferred.measurer}
      {shortCvPreferred.measurer}
      {resumePreferred.measurer}
      {rawResume.measurer}
    </>
  )

  const isEmpty = useMemo(
    () => !data.personal.name && !data.summary && data.experience.length === 0 && data.education.length === 0 && data.skills.length === 0,
    [data],
  )

  return (
    <div className="h-full flex flex-col">
      <WelcomeOverlay />
      <Header />
      <MobileViewToggle view={mobileView} setView={setMobileView} />
      <div className="flex-1 flex min-h-0 print:block">
        <aside
          className={`${darkMode ? 'theme-dark' : ''} w-full lg:w-[380px] shrink-0 border-r border-gray-200 bg-white overflow-y-auto print:hidden dark:bg-gray-900 dark:border-gray-800 ${
            mobileView === 'editor' ? 'block' : 'hidden lg:block'
          }`}
          aria-label="Editor"
        >
          <EditorPanel />
        </aside>
        <div className={`flex-1 flex-col min-w-0 print:block ${mobileView === 'preview' ? 'flex' : 'hidden lg:flex'}`}>
          <div className="print:hidden flex items-center justify-between px-4 py-2 border-b border-gray-200 bg-white shrink-0">
            <span className="text-xs text-gray-500">
              {pages.length} page{pages.length !== 1 ? 's' : ''} · A4
            </span>
            <ZoomControls />
          </div>
          {isEmpty && (
            <div className="print:hidden px-4 py-2 text-xs text-amber-700 bg-amber-50 border-b border-amber-200">
              Start building your document - add your personal information on the left to begin. This preview shows a live A4 page as you type.
            </div>
          )}
          {measurer}
          <DocumentPreview pages={pages} zoom={zoom} />
        </div>
      </div>
    </div>
  )
}

export default App
