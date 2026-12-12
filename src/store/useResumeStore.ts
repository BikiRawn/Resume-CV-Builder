import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  ResumeData,
  TemplateId,
  ExperienceEntry,
  EducationEntry,
  SkillEntry,
  ProjectEntry,
  CertificationEntry,
  LanguageEntry,
  AchievementEntry,
  PublicationEntry,
  TalkEntry,
  GrantEntry,
  TeachingEntry,
  ServiceEntry,
  HonorEntry,
  PagePadding,
  PreferredResumeSummaryLayout,
} from '../data/types'
import { placeholderData } from '../data/sampleData'
import { DEFAULT_PREFERRED_PALETTE_ID } from '../data/preferredPalettes'

const uid = () => Math.random().toString(36).slice(2, 10)

/**
 * Stable fallback for optional array fields. Using `?? []` inline in a
 * selector creates a brand-new array on every call, which - for an
 * undefined field, e.g. one a sample dataset never set - makes Zustand's
 * useSyncExternalStore see a "changed" snapshot on every render and loop
 * forever ("Maximum update depth exceeded", a blank screen). A module-level
 * constant is referentially stable, so the loop never starts.
 */
export const EMPTY_ARRAY: readonly never[] = []

export type TemplateFamily = 'standard' | 'preferred' | 'raw'

interface ResumeStore {
  data: ResumeData
  template: TemplateId
  /** 'standard' = the original CV/Resume designs; 'preferred' = the two
   * pixel-faithful ditto designs, selected via the same cv/resume toggle. */
  templateFamily: TemplateFamily
  /** Accent color theme id for the Preferred CV/Resume templates only -
   * see data/preferredPalettes.ts. Has no effect on the Standard templates. */
  preferredPaletteId: string
  /** Light/dark theme for the Preferred CV/Resume document itself -
   * independent of `darkMode` (which only themes the sidebar/top bar). */
  preferredTheme: 'light' | 'dark'
  /** Which Preferred CV design to render - 'academic' is the original ditto
   * (Priya Sharma), 'short' is the newer ditto (Alex Chen). No effect when
   * template === 'resume'. */
  preferredCvVariant: 'academic' | 'short'
  showContinuationHeader: boolean
  continuationName: string
  continuationText: string
  showContinuationLine: boolean
  showTopRule: boolean
  nameLayout: 'single' | 'stacked'
  preferredResumePadding: PagePadding
  preferredResumeSummaryLayout: PreferredResumeSummaryLayout
  zoom: number
  darkMode: boolean
  setTemplate: (t: TemplateId) => void
  setTemplateFamily: (f: TemplateFamily) => void
  setPreferredPaletteId: (id: string) => void
  setPreferredTheme: (t: 'light' | 'dark') => void
  setPreferredCvVariant: (v: 'academic' | 'short') => void
  setShowContinuationHeader: (show: boolean) => void
  setContinuationName: (name: string) => void
  setContinuationText: (text: string) => void
  setShowContinuationLine: (show: boolean) => void
  setShowTopRule: (show: boolean) => void
  setNameLayout: (layout: 'single' | 'stacked') => void
  setPreferredResumePadding: (side: keyof PagePadding, value: number) => void
  setPreferredResumeSummaryLayout: (patch: Partial<PreferredResumeSummaryLayout>) => void
  setZoom: (z: number) => void
  toggleDarkMode: () => void
  updatePersonal: (patch: Partial<ResumeData['personal']>) => void
  setSummary: (v: string) => void
  setVolunteering: (v: string) => void
  setWhyMe: (v: string) => void
  setStrengths: (v: string[]) => void
  setCertificationColumns: (columns: 1 | 2) => void
  setLanguageLayout: (layout: 'row' | 'column') => void

  addExperience: () => void
  updateExperience: (id: string, patch: Partial<ExperienceEntry>) => void
  removeExperience: (id: string) => void
  reorderExperience: (from: number, to: number) => void

  addEducation: () => void
  updateEducation: (id: string, patch: Partial<EducationEntry>) => void
  removeEducation: (id: string) => void
  reorderEducation: (from: number, to: number) => void

  addSkill: () => void
  updateSkill: (id: string, patch: Partial<SkillEntry>) => void
  removeSkill: (id: string) => void
  reorderSkill: (from: number, to: number) => void

  addProject: () => void
  updateProject: (id: string, patch: Partial<ProjectEntry>) => void
  removeProject: (id: string) => void
  reorderProject: (from: number, to: number) => void

  addCertification: () => void
  updateCertification: (id: string, patch: Partial<CertificationEntry>) => void
  removeCertification: (id: string) => void
  reorderCertification: (from: number, to: number) => void

  addLanguage: () => void
  updateLanguage: (id: string, patch: Partial<LanguageEntry>) => void
  removeLanguage: (id: string) => void
  reorderLanguage: (from: number, to: number) => void

  addAchievement: () => void
  updateAchievement: (id: string, patch: Partial<AchievementEntry>) => void
  removeAchievement: (id: string) => void
  reorderAchievement: (from: number, to: number) => void

  // Academic/CV-only sections
  setResearchInterests: (v: string) => void
  setReferencesNote: (v: string) => void

  addPublication: () => void
  updatePublication: (id: string, patch: Partial<PublicationEntry>) => void
  removePublication: (id: string) => void
  reorderPublication: (from: number, to: number) => void

  addTalk: () => void
  updateTalk: (id: string, patch: Partial<TalkEntry>) => void
  removeTalk: (id: string) => void
  reorderTalk: (from: number, to: number) => void

  addGrant: () => void
  updateGrant: (id: string, patch: Partial<GrantEntry>) => void
  removeGrant: (id: string) => void
  reorderGrant: (from: number, to: number) => void

  addTeaching: () => void
  updateTeaching: (id: string, patch: Partial<TeachingEntry>) => void
  removeTeaching: (id: string) => void
  reorderTeaching: (from: number, to: number) => void

  addService: () => void
  updateService: (id: string, patch: Partial<ServiceEntry>) => void
  removeService: (id: string) => void
  reorderService: (from: number, to: number) => void

  addHonor: () => void
  updateHonor: (id: string, patch: Partial<HonorEntry>) => void
  removeHonor: (id: string) => void
  reorderHonor: (from: number, to: number) => void

  loadData: (data: ResumeData) => void
  resetData: () => void
}

function reorder<T>(arr: T[], from: number, to: number): T[] {
  const copy = [...arr]
  const [moved] = copy.splice(from, 1)
  copy.splice(to, 0, moved)
  return copy
}

function makeListActions<K extends keyof ResumeData>(
  key: K,
  set: (fn: (s: ResumeStore) => Partial<ResumeStore>) => void,
  emptyItem: () => any,
) {
  return {
    add: () =>
      set((s) => ({
        data: { ...s.data, [key]: [...((s.data[key] as any[]) ?? []), emptyItem()] },
      })),
    update: (id: string, patch: any) =>
      set((s) => ({
        data: {
          ...s.data,
          [key]: ((s.data[key] as any[]) ?? []).map((item) =>
            item.id === id ? { ...item, ...patch } : item,
          ),
        },
      })),
    remove: (id: string) =>
      set((s) => ({
        data: {
          ...s.data,
          [key]: ((s.data[key] as any[]) ?? []).filter((item) => item.id !== id),
        },
      })),
    reorderItems: (from: number, to: number) =>
      set((s) => ({
        data: { ...s.data, [key]: reorder((s.data[key] as any[]) ?? [], from, to) },
      })),
  }
}

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set) => {
      const exp = makeListActions('experience', set, () => ({
        id: uid(),
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        highlights: [],
      }))
      const edu = makeListActions('education', set, () => ({
        id: uid(),
        institution: '',
        degree: '',
        startDate: '',
        endDate: '',
      }))
      const skill = makeListActions('skills', set, () => ({ id: uid(), name: '', level: 70 }))
      const proj = makeListActions('projects', set, () => ({ id: uid(), name: '', startDate: '', endDate: '', description: '' }))
      const cert = makeListActions('certifications', set, () => ({ id: uid(), name: '', description: '', issuer: '', year: '' }))
      const lang = makeListActions('languages', set, () => ({ id: uid(), name: '', level: '' }))
      const ach = makeListActions('achievements', set, () => ({ id: uid(), text: '' }))
      const pub = makeListActions('publications', set, () => ({ id: uid(), authors: '', title: '' }))
      const talk = makeListActions('talks', set, () => ({ id: uid(), title: '' }))
      const grant = makeListActions('grants', set, () => ({ id: uid(), name: '' }))
      const teach = makeListActions('teaching', set, () => ({ id: uid(), course: '' }))
      const svc = makeListActions('service', set, () => ({ id: uid(), text: '' }))
      const honor = makeListActions('honors', set, () => ({ id: uid(), title: '' }))

      return {
        data: placeholderData,
        template: 'cv',
        templateFamily: 'standard',
        preferredPaletteId: DEFAULT_PREFERRED_PALETTE_ID,
        preferredTheme: 'light',
        preferredCvVariant: 'academic',
        showContinuationHeader: true,
        continuationName: '',
        continuationText: 'continued',
        showContinuationLine: true,
        showTopRule: true,
        nameLayout: 'single',
        preferredResumePadding: { top: 40, right: 52, bottom: 44, left: 52 },
        preferredResumeSummaryLayout: { width: 68, textAlign: 'left', lineHeight: 1.7 },
        zoom: 0.85,
        darkMode: false,
        setTemplate: (t) => set({ template: t }),
        setTemplateFamily: (f) => set({ templateFamily: f }),
        setPreferredPaletteId: (id) => set({ preferredPaletteId: id }),
        setPreferredTheme: (t) => set({ preferredTheme: t }),
        setPreferredCvVariant: (v) => set({ preferredCvVariant: v }),
        setShowContinuationHeader: (show) => set({ showContinuationHeader: show }),
        setContinuationName: (name) => set({ continuationName: name }),
        setContinuationText: (text) => set({ continuationText: text }),
        setShowContinuationLine: (show) => set({ showContinuationLine: show }),
        setShowTopRule: (show) => set({ showTopRule: show }),
        setNameLayout: (layout) => set({ nameLayout: layout }),
        setPreferredResumePadding: (side, value) =>
          set((s) => ({
            preferredResumePadding: {
              ...s.preferredResumePadding,
              [side]: Number.isFinite(value) ? Math.min(300, Math.max(0, Math.round(value))) : 0,
            },
          })),
        setPreferredResumeSummaryLayout: (patch) =>
          set((s) => {
            const next = { ...s.preferredResumeSummaryLayout, ...patch }
            return {
              preferredResumeSummaryLayout: {
                ...next,
                width: Number.isFinite(next.width) ? Math.min(120, Math.max(10, next.width)) : 68,
                lineHeight: Number.isFinite(next.lineHeight) ? Math.min(3, Math.max(1, next.lineHeight)) : 1.7,
              },
            }
          }),
        setZoom: (z) => set({ zoom: Math.min(1.5, Math.max(0.3, z)) }),
        toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
        updatePersonal: (patch) =>
          set((s) => ({ data: { ...s.data, personal: { ...s.data.personal, ...patch } } })),
        setSummary: (v) => set((s) => ({ data: { ...s.data, summary: v } })),
        setVolunteering: (v) => set((s) => ({ data: { ...s.data, volunteering: v } })),
        setWhyMe: (v) => set((s) => ({ data: { ...s.data, whyMe: v } })),
        setStrengths: (v) => set((s) => ({ data: { ...s.data, strengths: v } })),
        setCertificationColumns: (columns) => set((s) => ({ data: { ...s.data, certificationColumns: columns } })),
        setLanguageLayout: (layout) => set((s) => ({ data: { ...s.data, languageLayout: layout } })),

        addExperience: exp.add,
        updateExperience: exp.update,
        removeExperience: exp.remove,
        reorderExperience: exp.reorderItems,

        addEducation: edu.add,
        updateEducation: edu.update,
        removeEducation: edu.remove,
        reorderEducation: edu.reorderItems,

        addSkill: skill.add,
        updateSkill: skill.update,
        removeSkill: skill.remove,
        reorderSkill: skill.reorderItems,

        addProject: proj.add,
        updateProject: proj.update,
        removeProject: proj.remove,
        reorderProject: proj.reorderItems,

        addCertification: cert.add,
        updateCertification: cert.update,
        removeCertification: cert.remove,
        reorderCertification: cert.reorderItems,

        addLanguage: lang.add,
        updateLanguage: lang.update,
        removeLanguage: lang.remove,
        reorderLanguage: lang.reorderItems,

        addAchievement: ach.add,
        updateAchievement: ach.update,
        removeAchievement: ach.remove,
        reorderAchievement: ach.reorderItems,

        setResearchInterests: (v) => set((s) => ({ data: { ...s.data, researchInterests: v } })),
        setReferencesNote: (v) => set((s) => ({ data: { ...s.data, referencesNote: v } })),

        addPublication: pub.add,
        updatePublication: pub.update,
        removePublication: pub.remove,
        reorderPublication: pub.reorderItems,

        addTalk: talk.add,
        updateTalk: talk.update,
        removeTalk: talk.remove,
        reorderTalk: talk.reorderItems,

        addGrant: grant.add,
        updateGrant: grant.update,
        removeGrant: grant.remove,
        reorderGrant: grant.reorderItems,

        addTeaching: teach.add,
        updateTeaching: teach.update,
        removeTeaching: teach.remove,
        reorderTeaching: teach.reorderItems,

        addService: svc.add,
        updateService: svc.update,
        removeService: svc.remove,
        reorderService: svc.reorderItems,

        addHonor: honor.add,
        updateHonor: honor.update,
        removeHonor: honor.remove,
        reorderHonor: honor.reorderItems,

        loadData: (data) => set({ data }),
        resetData: () => set({ data: placeholderData }),
      }
    },
    { name: 'cv-resume-maker-storage' },
  ),
)
