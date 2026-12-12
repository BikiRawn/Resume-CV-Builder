export type TemplateId = 'cv' | 'resume'

export interface PagePadding {
  top: number
  right: number
  bottom: number
  left: number
}

export interface PreferredResumeSummaryLayout {
  width: number
  textAlign: 'left' | 'center' | 'right' | 'justify'
  lineHeight: number
}

export interface PersonalInfo {
  name: string
  title: string
  email: string
  phone: string
  location: string
  website?: string
  linkedin?: string
  photo?: string
  dateOfBirth?: string
  gender?: string
  nationality?: string
  /** Academic/CV-only fields - affiliated institution, Google Scholar profile, ORCID iD. */
  institution?: string
  googleScholar?: string
  orcid?: string
  /** Resume-only field - GitHub profile URL. */
  github?: string
}

export interface ExperienceEntry {
  id: string
  company: string
  position: string
  location?: string
  startDate: string
  endDate: string
  current?: boolean
  description?: string
  highlights: string[]
}

export interface EducationEntry {
  id: string
  institution: string
  degree: string
  field?: string
  startDate: string
  endDate: string
  description?: string
}

export interface SkillEntry {
  id: string
  name: string
  level?: number // 0-100
  /** Resume-only field - groups skills into labeled rows (e.g. "Languages",
   * "Frameworks") instead of individual proficiency bars, when set. */
  category?: string
}

export interface ProjectEntry {
  id: string
  name: string
  startDate?: string
  endDate?: string
  current?: boolean
  description?: string
  technologies?: string
  url?: string
}

export interface CertificationEntry {
  id: string
  name: string
  description?: string
  issuer?: string
  year?: string
}

export interface LanguageEntry {
  id: string
  name: string
  level?: string
}

export interface AchievementEntry {
  id: string
  text: string
}

/** Academic/CV-only content - a full academic CV (research interests,
 * publications, talks, grants, teaching, service, honors, references). */
export interface PublicationEntry {
  id: string
  authors: string
  title: string
  journal?: string
  citation?: string // e.g. "20(4):512–524"
  year?: string
  doi?: string
}

export interface TalkEntry {
  id: string
  title: string
  venue?: string
  date?: string
  type?: string // e.g. "Invited Talk", "Poster"
}

export interface GrantEntry {
  id: string
  name: string
  description?: string
  period?: string
  amount?: string
}

export interface TeachingEntry {
  id: string
  course: string
  institution?: string
  role?: string
  period?: string
}

export interface ServiceEntry {
  id: string
  text: string
}

export interface HonorEntry {
  id: string
  title: string
  year?: string
}

export interface ResumeData {
  personal: PersonalInfo
  summary?: string
  strengths: string[]
  experience: ExperienceEntry[]
  education: EducationEntry[]
  skills: SkillEntry[]
  projects?: ProjectEntry[]
  certifications?: CertificationEntry[]
  /** Number of columns used to display certifications in supported templates. */
  certificationColumns?: 1 | 2
  languages?: LanguageEntry[]
  /** Controls whether languages are shown in a row or in a column. */
  languageLayout?: 'row' | 'column'
  achievements?: AchievementEntry[]
  whyMe?: string
  additionalInfo?: {
    openToRelocate?: boolean
    noticePeriod?: string
  }
  /** Academic/CV-only sections - not rendered by the Resume template. */
  researchInterests?: string
  publications?: PublicationEntry[]
  talks?: TalkEntry[]
  grants?: GrantEntry[]
  teaching?: TeachingEntry[]
  service?: ServiceEntry[]
  honors?: HonorEntry[]
  referencesNote?: string
  /** Preferred Short CV-only field - one line about volunteer work, shown in
   * its "Additional" grid alongside Languages. */
  volunteering?: string
}
