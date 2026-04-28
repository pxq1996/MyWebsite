export const SECTION_IDS = {
  home: 'home',
  projects: 'projects',
  contact: 'contact',
} as const

export const NAV_ITEMS = [
  { id: SECTION_IDS.home, label: '首页' },
  { id: SECTION_IDS.projects, label: '项目' },
  { id: SECTION_IDS.contact, label: '联系我' },
] as const
