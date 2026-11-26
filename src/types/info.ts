// Data types for the project information (src/info/data.ts).
//
// Most values are translation keys (e.g. "education[0].name") which Vue-i18n
// resolves through the lang/*.json files; plain strings are shown as-is.

export interface PortfolioPicture {
  img: string
  title?: string
}

export interface PortfolioEntry {
  name: string
  title?: string
  pictures: PortfolioPicture[]
  technologies: string[]
  category: string
  date: string
  github: string
  visit: string
  description: string
}

export interface Experience {
  name: string
  place: string
  date: string
  position: string
  description: string
  skills: string[]
}

export interface Education {
  name: string
  place: string
  date: string
  position: string
  description: string
  skills: string
  gpa?: string
}

export interface TimelineEntry {
  // Keys into the lang files, or plain strings when no translation exists.
  name: string
  place: string
  date: string
  degree?: string
  position: string
  gpa?: string
  description: string
}

export interface TimelineData {
  title: string
  data: TimelineEntry[]
}

export interface SkillGroup {
  title: string
  info: string[]
  icon: string
}

/** Entries stored as placeholders in info.js — the real data lives in the lang files. */
export interface PortfolioPlaceholder {
  name: string
  pictures: string
  technologies: string
  category: string
  date: string
  github: string
  visit: string
  description: string
}

export interface Info {
  name: string
  logo_name: string
  flat_picture: string
  config: { use_cookies: boolean; navbar: { blur: boolean } }
  about_me: string
  description: string
  links: { linkedin: string; github: string; behance?: string; resume: string }
  education: Education[]
  experience: string
  experiences: Experience[]
  /** Translation key that resolves to the skills groups array in the lang files. */
  skills: string
  /** Placeholder entries — the real portfolio data is read from the lang files. */
  portfolio: PortfolioPlaceholder[]
}
