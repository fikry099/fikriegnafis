export const sceneTargets = [
  'overview',
  'monitor',
  'corkboard',
  'phone',
  'server',
  'map',
] as const

export type SceneTarget = (typeof sceneTargets)[number]
export type InteractiveTarget = Exclude<SceneTarget, 'overview'>

export interface PortfolioProject {
  id: string
  name: string
  role: string | null
  year: number | null
  status: string
  logo: string
  summary: string
  highlights: string[]
  techStack: string[]
  demoUrl: string | null
  repoUrl: string | null
}

export interface PortfolioCertificate {
  id: string
  name: string
  issuer: string
  date: string
  category: 'Juara 1' | 'Juara 3' | 'Finalis Nasional' | 'Pelatihan' | 'Workshop'
  description: string
  certificateNumber?: string
  image: string
}

export type SkillGroupIcon =
  | 'frontend'
  | 'backend'
  | 'tools'
  | 'design'
  | 'ai'
  | 'api'

export interface SkillGroup {
  id: string
  name: string
  icon: SkillGroupIcon
  skills: string[]
}

export type ProfileLinkKind = 'github' | 'linkedin' | 'email' | 'phone' | 'cv'

export interface ProfileLink {
  label: string
  kind: ProfileLinkKind
  url: string | null
}

export interface PortfolioProfile {
  name: string
  role: string
  organization: string
  location: string
  summary: string[]
  interests: string[]
  links: ProfileLink[]
}

export type ExperienceType =
  | 'Kepemimpinan'
  | 'Proyek Klien'
  | 'Freelance'
  | 'Kompetisi'

export interface PortfolioExperience {
  id: string
  role: string
  organization: string
  period: string
  type: ExperienceType
  summary: string
  highlights: string[]
}

export interface PortfolioData {
  projects: PortfolioProject[]
  certificates: PortfolioCertificate[]
  skillGroups: SkillGroup[]
  profile: PortfolioProfile
  experiences: PortfolioExperience[]
}
