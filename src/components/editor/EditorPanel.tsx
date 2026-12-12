import { useState } from 'react'
import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { PersonalInfoForm } from './PersonalInfoForm'
import { SummaryForm } from './SummaryForm'
import { WhyMeForm, StrengthsForm } from './WhyMeAndStrengthsForm'
import { ExperienceForm } from './ExperienceForm'
import { EducationForm } from './EducationForm'
import { SkillsForm } from './SkillsForm'
import { ProjectsForm } from './ProjectsForm'
import { CertificationsForm } from './CertificationsForm'
import { LanguagesForm } from './LanguagesForm'
import { AchievementsForm } from './AchievementsForm'
import { AdditionalInfoForm } from './AdditionalInfoForm'
import {
  ResearchInterestsForm, PublicationsForm, TalksForm, GrantsForm, TeachingForm, ServiceForm, HonorsForm, ReferencesNoteForm, VolunteeringForm,
} from './AcademicForms'
import { ShortCvProfileForm, ShortCvSkillsForm, ShortCvCertificationsForm, ShortCvLanguagesForm } from './ShortCvForms'
import { useResumeStore } from '../../store/useResumeStore'
import { PREFERRED_PALETTES } from '../../data/preferredPalettes'
import { Check, Sun, Moon } from 'lucide-react'
import { TextInput } from '../ui/FormControls'

interface Section {
  id: string
  title: string
  count?: number
  hint?: string
  content: ReactNode
}

function PalettePicker() {
  const preferredPaletteId = useResumeStore((s) => s.preferredPaletteId)
  const setPreferredPaletteId = useResumeStore((s) => s.setPreferredPaletteId)

  return (
    <div className="mt-2.5">
      <span className="text-[10px] font-semibold text-purple-700 dark:text-purple-300 uppercase tracking-wide">Accent Color</span>
      <div className="mt-1.5 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Preferred accent color">
        {PREFERRED_PALETTES.map((p) => {
          const active = p.id === preferredPaletteId
          return (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={active}
              title={p.name}
              onClick={() => setPreferredPaletteId(p.id)}
              className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500 ${
                active ? 'border-white dark:border-gray-900 shadow-md scale-110' : 'border-transparent hover:scale-105'
              }`}
              style={{ backgroundColor: p.light.accent, boxShadow: active ? `0 0 0 2px ${p.light.accent}` : undefined }}
            >
              {active && <Check size={13} className="text-white drop-shadow" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function PreferredThemeToggle() {
  const preferredTheme = useResumeStore((s) => s.preferredTheme)
  const setPreferredTheme = useResumeStore((s) => s.setPreferredTheme)

  const options: { id: 'light' | 'dark'; label: string; icon: ReactNode }[] = [
    { id: 'light', label: 'Light', icon: <Sun size={13} /> },
    { id: 'dark', label: 'Dark', icon: <Moon size={13} /> },
  ]

  return (
    <div className="mt-2.5">
      <span className="text-[10px] font-semibold text-purple-700 dark:text-purple-300 uppercase tracking-wide">Document Theme</span>
      <div role="radiogroup" aria-label="Preferred document theme" className="mt-1.5 flex items-center gap-1.5">
        {options.map((opt) => {
          const active = preferredTheme === opt.id
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setPreferredTheme(opt.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 ${
                active
                  ? 'bg-purple-700 border-purple-700 text-white dark:bg-purple-500 dark:border-purple-500'
                  : 'bg-white border-purple-200 text-purple-700 hover:bg-purple-50 dark:bg-gray-900 dark:border-purple-900 dark:text-purple-300 dark:hover:bg-purple-950/40'
              }`}
            >
              {opt.icon}
              {opt.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function ContinuationHeaderToggle() {
  const showContinuationHeader = useResumeStore((s) => s.showContinuationHeader)
  const setShowContinuationHeader = useResumeStore((s) => s.setShowContinuationHeader)
  const continuationName = useResumeStore((s) => s.continuationName)
  const setContinuationName = useResumeStore((s) => s.setContinuationName)
  const continuationText = useResumeStore((s) => s.continuationText)
  const setContinuationText = useResumeStore((s) => s.setContinuationText)
  const showContinuationLine = useResumeStore((s) => s.showContinuationLine)
  const setShowContinuationLine = useResumeStore((s) => s.setShowContinuationLine)
  const personalName = useResumeStore((s) => s.data.personal.name)

  return (
    <div className="mt-2.5">
      <label className="flex items-center justify-between gap-3 text-xs text-purple-700 dark:text-purple-300">
        <span>
          <span className="block text-[10px] font-semibold uppercase tracking-wide">Page Break Tag</span>
          <span className="block mt-0.5 text-[10.5px] text-gray-500 dark:text-gray-400">Show name and continuation text on new pages</span>
        </span>
        <input
          type="checkbox"
          checked={showContinuationHeader}
          onChange={(event) => setShowContinuationHeader(event.target.checked)}
          className="h-4 w-4 shrink-0 accent-blue-600"
        />
      </label>
      {showContinuationHeader && (
        <div className="mt-2 flex flex-col gap-1.5">
          <TextInput
            value={continuationName}
            onChange={(event) => setContinuationName(event.target.value)}
            placeholder={`Name (default: ${personalName || 'Your Name'})`}
            aria-label="Page break name"
            className="text-xs"
          />
          <TextInput
            value={continuationText}
            onChange={(event) => setContinuationText(event.target.value)}
            placeholder="Continuation word"
            aria-label="Page break continuation text"
            className="text-xs"
          />
          <label className="flex items-center justify-between rounded-md border border-gray-200 px-2.5 py-1.5 text-[11px] text-gray-600 dark:border-gray-700 dark:text-gray-300">
            <span>Show header line</span>
            <input
              type="checkbox"
              checked={showContinuationLine}
              onChange={(event) => setShowContinuationLine(event.target.checked)}
              className="h-3.5 w-3.5 accent-blue-600"
            />
          </label>
        </div>
      )}
    </div>
  )
}

function TopRuleToggle() {
  const showTopRule = useResumeStore((s) => s.showTopRule)
  const setShowTopRule = useResumeStore((s) => s.setShowTopRule)

  return (
    <label className="mt-2.5 flex items-center justify-between gap-3 text-xs text-purple-700 dark:text-purple-300">
      <span>
        <span className="block text-[10px] font-semibold uppercase tracking-wide">Top Rule</span>
        <span className="block mt-0.5 text-[10.5px] text-gray-500 dark:text-gray-400">Show the line across the top of the page</span>
      </span>
      <input
        type="checkbox"
        checked={showTopRule}
        onChange={(event) => setShowTopRule(event.target.checked)}
        className="h-4 w-4 shrink-0 accent-blue-600"
      />
    </label>
  )
}

function NameLayoutToggle() {
  const data = useResumeStore((s) => s.data)
  const nameLayout = useResumeStore((s) => s.nameLayout)
  const setNameLayout = useResumeStore((s) => s.setNameLayout)
  const hasPhoto = Boolean(data.personal.photo)

  return (
    <div className="mt-2.5">
      <span className="text-[10px] font-semibold text-blue-700 dark:text-blue-300 uppercase tracking-wide">Name Layout</span>
      <div role="radiogroup" aria-label="Resume name layout" className="mt-1.5 flex items-center gap-1.5">
        {([
          { id: 'single' as const, label: 'One line', disabled: false },
          { id: 'stacked' as const, label: 'Surname below', disabled: !hasPhoto },
        ]).map((option) => {
          const active = nameLayout === option.id && !(option.id === 'stacked' && !hasPhoto)
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={active}
              disabled={option.disabled}
              onClick={() => setNameLayout(option.id)}
              title={option.disabled ? 'Add a profile photo to use this layout' : undefined}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 ${
                option.disabled
                  ? 'cursor-not-allowed border-gray-200 text-gray-300 dark:border-gray-700 dark:text-gray-600'
                  : active
                    ? 'bg-blue-700 border-blue-700 text-white dark:bg-blue-500 dark:border-blue-500'
                    : 'bg-white border-blue-200 text-blue-700 hover:bg-blue-50 dark:bg-gray-900 dark:border-blue-900 dark:text-blue-300 dark:hover:bg-blue-950/40'
              }`}
            >
              {option.label}
            </button>
          )
        })}
      </div>
      {!hasPhoto && <span className="block mt-1 text-[10.5px] text-gray-500 dark:text-gray-400">Surname below is available with a profile photo</span>}
    </div>
  )
}

function PreferredResumePaddingControls() {
  const padding = useResumeStore((s) => s.preferredResumePadding)
  const setPadding = useResumeStore((s) => s.setPreferredResumePadding)
  const sides: { id: keyof typeof padding; label: string }[] = [
    { id: 'top', label: 'Top' },
    { id: 'right', label: 'Right' },
    { id: 'bottom', label: 'Bottom' },
    { id: 'left', label: 'Left' },
  ]

  return (
    <div className="mt-2.5">
      <span className="text-[10px] font-semibold text-blue-700 dark:text-blue-300 uppercase tracking-wide">Page Padding (px)</span>
      <div className="mt-1.5 grid grid-cols-2 gap-2">
        {sides.map(({ id, label }) => (
          <label key={id} className="flex items-center justify-between gap-2 text-[11px] text-gray-600 dark:text-gray-300">
            <span>{label}</span>
            <input
              type="number"
              min={0}
              max={300}
              step={1}
              value={padding[id]}
              onChange={(event) => setPadding(id, Number(event.target.value))}
              aria-label={`${label} page padding`}
              className="w-16 rounded-md border border-gray-300 bg-white px-2 py-1 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
            />
          </label>
        ))}
      </div>
    </div>
  )
}

function CvVariantToggle() {
  const preferredCvVariant = useResumeStore((s) => s.preferredCvVariant)
  const setPreferredCvVariant = useResumeStore((s) => s.setPreferredCvVariant)

  const options: { id: 'academic' | 'short'; label: string }[] = [
    { id: 'academic', label: 'Academic' },
    { id: 'short', label: 'Short' },
  ]

  return (
    <div className="mt-2.5">
      <span className="text-[10px] font-semibold text-purple-700 dark:text-purple-300 uppercase tracking-wide">CV Design</span>
      <div role="radiogroup" aria-label="Preferred CV design" className="mt-1.5 flex items-center gap-1.5">
        {options.map((opt) => {
          const active = preferredCvVariant === opt.id
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setPreferredCvVariant(opt.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 ${
                active
                  ? 'bg-purple-700 border-purple-700 text-white dark:bg-purple-500 dark:border-purple-500'
                  : 'bg-white border-purple-200 text-purple-700 hover:bg-purple-50 dark:bg-gray-900 dark:border-purple-900 dark:text-purple-300 dark:hover:bg-purple-950/40'
              }`}
            >
              {opt.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function AccordionItem({ section, open, onToggle }: { section: Section; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-gray-200 last:border-b-0 dark:border-gray-800">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 dark:hover:bg-gray-800/60"
      >
        <span className="flex flex-col gap-0.5">
          <span className="flex items-center gap-2 text-sm font-semibold text-gray-800 dark:text-gray-100">
            {section.title}
            {typeof section.count === 'number' && section.count > 0 && (
              <span className="text-[10px] font-bold bg-blue-100 text-blue-700 rounded-full px-1.5 py-0.5 dark:bg-blue-900 dark:text-blue-300">
                {section.count}
              </span>
            )}
          </span>
          {section.hint && <span className="text-[10.5px] text-gray-400 dark:text-gray-500">{section.hint}</span>}
        </span>
        <ChevronDown
          size={16}
          className={`text-gray-400 transition-transform shrink-0 dark:text-gray-500 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && <div className="px-4 pb-4">{section.content}</div>}
    </div>
  )
}

export function EditorPanel() {
  const [openId, setOpenId] = useState<string>('personal')
  const data = useResumeStore((s) => s.data)
  const template = useResumeStore((s) => s.template)
  const templateFamily = useResumeStore((s) => s.templateFamily)
  const preferredCvVariant = useResumeStore((s) => s.preferredCvVariant)

  // The Preferred designs are ditto ports of two specific reference files -
  // each only uses a fixed subset of fields (no Core Strengths/Achievements/
  // Certifications/Projects/Languages/etc.), unlike the Standard templates'
  // more flexible section sets. See PreferredCVTemplate.tsx / PreferredResumeTemplate.tsx.
  const preferredCv: Section[] = [
    { id: 'personal', title: 'Personal Information', content: <PersonalInfoForm /> },
    { id: 'research-interests', title: 'Research Interests', hint: 'Optional', content: <ResearchInterestsForm /> },
    { id: 'education', title: 'Education', count: data.education.length, content: <EducationForm /> },
    { id: 'experience', title: 'Academic Positions', count: data.experience.length, content: <ExperienceForm /> },
    { id: 'publications', title: 'Selected Publications', count: data.publications?.length, content: <PublicationsForm /> },
    { id: 'talks', title: 'Conference Presentations', count: data.talks?.length, content: <TalksForm /> },
    { id: 'grants', title: 'Grants & Funding', count: data.grants?.length, content: <GrantsForm /> },
    { id: 'teaching', title: 'Teaching Experience', count: data.teaching?.length, content: <TeachingForm /> },
    { id: 'service', title: 'Service & Outreach', count: data.service?.length, content: <ServiceForm /> },
    { id: 'honors', title: 'Awards & Honors', count: data.honors?.length, content: <HonorsForm /> },
    { id: 'skills', title: 'Technical Skills', count: data.skills.length, content: <SkillsForm />, hint: 'Group by category for labeled rows' },
    { id: 'references', title: 'References', hint: 'Optional', content: <ReferencesNoteForm /> },
  ]

  // Ditto port of "Alex Chen" - a shorter, single-column CV with flat skill
  // chips (no categories/levels), certifications inline under Education, and
  // a Languages/Volunteering "Additional" grid. See PreferredShortCVTemplate.tsx.
  const preferredShortCv: Section[] = [
    { id: 'personal', title: 'Personal Information', content: <PersonalInfoForm /> },
    { id: 'summary', title: 'Profile', content: <ShortCvProfileForm /> },
    { id: 'skills', title: 'Core Skills', count: data.skills.length, content: <ShortCvSkillsForm />, hint: 'Shown as chips - no level or category' },
    { id: 'experience', title: 'Experience', count: data.experience.length, content: <ExperienceForm /> },
    { id: 'education', title: 'Education', count: data.education.length, content: <EducationForm /> },
    { id: 'certifications', title: 'Certifications', count: data.certifications?.length, content: <ShortCvCertificationsForm />, hint: 'Shown inline under Education' },
    { id: 'languages', title: 'Languages', count: data.languages?.length, content: <ShortCvLanguagesForm />, hint: 'Shown in the Additional section' },
    { id: 'volunteering', title: 'Volunteering', hint: 'Optional, shown in the Additional section', content: <VolunteeringForm /> },
  ]

  const preferredResume: Section[] = [
    { id: 'personal', title: 'Personal Information', content: <PersonalInfoForm /> },
    { id: 'summary', title: 'Summary', content: <SummaryForm showLayoutControls /> },
    { id: 'experience', title: 'Experience', count: data.experience.length, content: <ExperienceForm /> },
    { id: 'projects', title: 'Project Experience', count: data.projects?.length, content: <ProjectsForm /> },
    { id: 'certifications', title: 'Certifications', count: data.certifications?.length, content: <CertificationsForm /> },
    { id: 'education', title: 'Education', count: data.education.length, content: <EducationForm /> },
    { id: 'languages', title: 'Languages', count: data.languages?.length, content: <LanguagesForm /> },
    { id: 'skills', title: 'Skills', count: data.skills.length, content: <SkillsForm />, hint: 'Group by category for labeled rows' },
  ]

  // "Test: Preferred Raw Resume" - its own fixed section set for an ML/AI
  // Engineer resume; the preview shows the generated LaTeX source, not a
  // formatted document.
  const rawResume: Section[] = [
    { id: 'personal', title: 'Personal Details', content: <PersonalInfoForm /> },
    { id: 'summary', title: 'Professional Summary', content: <SummaryForm /> },
    { id: 'skills', title: 'Technical Skills', count: data.skills.length, content: <SkillsForm />, hint: 'Set a category (Programming, ML/AI, Tools…) per skill for labeled rows' },
    { id: 'experience', title: 'Experience', count: data.experience.length, content: <ExperienceForm /> },
    { id: 'projects', title: 'Projects', count: data.projects?.length, content: <ProjectsForm /> },
    { id: 'education', title: 'Education', count: data.education.length, content: <EducationForm /> },
    { id: 'certifications', title: 'Certifications', count: data.certifications?.length, content: <CertificationsForm /> },
  ]

  if (templateFamily === 'raw') {
    return (
      <nav aria-label="Resume section editor" className="divide-y divide-gray-100 dark:divide-gray-800">
        <div className="px-4 py-2 bg-emerald-50/60 border-b border-emerald-100 dark:bg-emerald-950/40 dark:border-emerald-900">
          <p className="text-[11px] text-emerald-800 dark:text-emerald-300">
            Editing fields for <strong className="font-semibold">LaTex Code Resume</strong> - a one-page, ATS-friendly ML/AI
            Engineer resume. Use Export / Print PDF to save it.
          </p>
        </div>
        {rawResume.map((s) => (
          <AccordionItem key={s.id} section={s} open={openId === s.id} onToggle={() => setOpenId(openId === s.id ? '' : s.id)} />
        ))}
      </nav>
    )
  }

  if (templateFamily === 'preferred') {
    const sections = template === 'cv' ? (preferredCvVariant === 'academic' ? preferredCv : preferredShortCv) : preferredResume
    const label = template === 'cv' ? (preferredCvVariant === 'academic' ? 'Preferred CV (Academic)' : 'Preferred CV (Short)') : 'Preferred Resume'
    return (
      <nav aria-label="Resume section editor" className="divide-y divide-gray-100 dark:divide-gray-800">
        <div className="px-4 py-2 bg-purple-50/60 border-b border-purple-100 dark:bg-purple-950/40 dark:border-purple-900">
          <p className="text-[11px] text-purple-700 dark:text-purple-300">
            Editing fields for <strong className="font-semibold">{label}</strong> - a ditto design with its own fixed section set.
          </p>
          {template === 'cv' && <CvVariantToggle />}
          <PalettePicker />
          <PreferredThemeToggle />
          <ContinuationHeaderToggle />
          <TopRuleToggle />
          <NameLayoutToggle />
          {template === 'resume' && <PreferredResumePaddingControls />}
        </div>
        {sections.map((s) => (
          <AccordionItem key={s.id} section={s} open={openId === s.id} onToggle={() => setOpenId(openId === s.id ? '' : s.id)} />
        ))}
      </nav>
    )
  }

  // Each template only renders a subset of sections (see CVTemplate.tsx /
  // ResumeTemplate.tsx block builders) - the editor mirrors that per template
  // so users aren't filling in fields that have no effect on the preview.
  const common: Section[] = [
    { id: 'personal', title: 'Personal Information', content: <PersonalInfoForm /> },
    { id: 'summary', title: 'Professional Summary', content: <SummaryForm /> },
    {
      id: 'strengths',
      title: template === 'cv' ? 'Core Competencies' : 'Core Strengths',
      count: data.strengths.length,
      content: <StrengthsForm />,
    },
    {
      id: 'experience',
      title: template === 'cv' ? 'Professional Experience' : 'Work Experience',
      count: data.experience.length,
      content: <ExperienceForm />,
    },
  ]

  const cvOnly: Section[] = [
    { id: 'research-interests', title: 'Research Interests', hint: 'Optional, for academic CVs', content: <ResearchInterestsForm /> },
    { id: 'achievements', title: 'Key Achievements', count: data.achievements?.length, content: <AchievementsForm /> },
    { id: 'education', title: 'Education', count: data.education.length, content: <EducationForm /> },
    { id: 'publications', title: 'Selected Publications', count: data.publications?.length, hint: 'Optional, for academic CVs', content: <PublicationsForm /> },
    { id: 'talks', title: 'Conference Presentations', count: data.talks?.length, hint: 'Optional, for academic CVs', content: <TalksForm /> },
    { id: 'grants', title: 'Grants & Funding', count: data.grants?.length, hint: 'Optional, for academic CVs', content: <GrantsForm /> },
    { id: 'teaching', title: 'Teaching Experience', count: data.teaching?.length, hint: 'Optional, for academic CVs', content: <TeachingForm /> },
    { id: 'certifications', title: 'Certifications & Training', count: data.certifications?.length, content: <CertificationsForm /> },
    { id: 'skills', title: 'Technical Skills', count: data.skills.length, content: <SkillsForm /> },
    { id: 'projects', title: 'Projects', count: data.projects?.length, content: <ProjectsForm /> },
    { id: 'languages', title: 'Languages', count: data.languages?.length, content: <LanguagesForm /> },
    { id: 'service', title: 'Service & Outreach', count: data.service?.length, hint: 'Optional, for academic CVs', content: <ServiceForm /> },
    { id: 'honors', title: 'Awards & Honors', count: data.honors?.length, content: <HonorsForm /> },
    { id: 'references', title: 'References', hint: 'Optional, for academic CVs', content: <ReferencesNoteForm /> },
    { id: 'whyme', title: 'Why I Am the Right Choice?', content: <WhyMeForm /> },
    { id: 'additional', title: 'Additional Info', content: <AdditionalInfoForm /> },
  ]

  const resumeOnly: Section[] = [
    { id: 'education', title: 'Education', count: data.education.length, content: <EducationForm /> },
    { id: 'skills', title: 'Skills Summary', count: data.skills.length, content: <SkillsForm />, hint: 'Shown in the sidebar' },
    { id: 'certifications', title: 'Certifications', count: data.certifications?.length, content: <CertificationsForm />, hint: 'Shown in the sidebar' },
    { id: 'projects', title: 'Project Highlights', count: data.projects?.length, content: <ProjectsForm />, hint: 'Shown in the sidebar' },
    { id: 'languages', title: 'Languages', count: data.languages?.length, content: <LanguagesForm />, hint: 'Shown in the Personal Profile section' },
    { id: 'whyme', title: 'Why I Am the Right Choice?', content: <WhyMeForm /> },
  ]

  const sections: Section[] = [...common, ...(template === 'cv' ? cvOnly : resumeOnly)]

  return (
    <nav aria-label="Resume section editor" className="divide-y divide-gray-100 dark:divide-gray-800">
      <div className="px-4 py-2 bg-blue-50/60 border-b border-blue-100 dark:bg-blue-950/40 dark:border-blue-900">
        <p className="text-[11px] text-blue-700 dark:text-blue-300">
          Editing fields for the <strong className="font-semibold capitalize">{template}</strong> - sections shown here match what it displays.
        </p>
        <><ContinuationHeaderToggle /><NameLayoutToggle /></>
      </div>
      {sections.map((s) => (
        <AccordionItem key={s.id} section={s} open={openId === s.id} onToggle={() => setOpenId(openId === s.id ? '' : s.id)} />
      ))}
    </nav>
  )
}
