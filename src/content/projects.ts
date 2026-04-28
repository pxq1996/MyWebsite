import projectAurora from '../assets/projects/project-aurora.svg'
import projectBeacon from '../assets/projects/project-beacon.svg'
import projectCascade from '../assets/projects/project-cascade.svg'
import projectNova from '../assets/projects/project-nova.svg'

export type ProjectItem = {
  id: string
  name: string
  insight: string
  githubUrl: string
  imageSrc: string
  imageAlt: string
}

export const PROJECT_SECTION_COPY = {
  eyebrow: 'Projects',
  title: '精选项目',
  description:
    '从产品体验、工程质量到交付效率，以下项目展示了我在不同场景下的全链路思考与落地能力。',
} as const

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aurora-dashboard',
    name: 'Aurora Dashboard',
    insight: '把多源业务指标整合为统一决策面板，降低跨团队协作中的信息切换成本。',
    githubUrl: 'https://github.com/pangxuqiang/aurora-dashboard',
    imageSrc: projectAurora,
    imageAlt: 'Aurora Dashboard 项目截图',
  },
  {
    id: 'beacon-ops',
    name: 'Beacon Ops',
    insight: '围绕发布、回滚和告警流转重构运维看板，让异常定位路径更短、更清晰。',
    githubUrl: 'https://github.com/pangxuqiang/beacon-ops',
    imageSrc: projectBeacon,
    imageAlt: 'Beacon Ops 项目截图',
  },
  {
    id: 'cascade-commerce',
    name: 'Cascade Commerce',
    insight: '聚焦高并发电商首页渲染链路，通过模块化设计提升首屏性能与维护效率。',
    githubUrl: 'https://github.com/pangxuqiang/cascade-commerce',
    imageSrc: projectCascade,
    imageAlt: 'Cascade Commerce 项目截图',
  },
  {
    id: 'nova-workbench',
    name: 'Nova Workbench',
    insight: '为内容协作流程设计统一工作台，把编辑、审核和资产管理串成顺畅闭环。',
    githubUrl: 'https://github.com/pangxuqiang/nova-workbench',
    imageSrc: projectNova,
    imageAlt: 'Nova Workbench 项目截图',
  },
] as const
