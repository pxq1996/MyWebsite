## Requirements

### Requirement: Homepage hero presents core personal identity
首页 SHALL 在首屏提供一个全屏高度的 Hero Section，并在视觉中心区域展示姓名、职业和一句简介文案，作为个人品牌站的主要信息入口。

#### Scenario: Hero content is visible on first screen
- **GIVEN** 用户首次进入首页
- **WHEN** 首页完成渲染
- **THEN** 用户 MUST 在首屏看到姓名、职业和一句简介文案

#### Scenario: Hero remains readable on narrow screens
- **GIVEN** 用户在窄屏设备上访问首页
- **WHEN** Hero Section 以移动端布局显示
- **THEN** 文案 MUST 保持完整可读，且主要内容不应超出首屏容器

### Requirement: Homepage hero provides primary project CTA
首页 Hero SHALL 提供一个主 CTA，用于引导用户从首屏进入项目展示内容。

#### Scenario: CTA links to project section
- **GIVEN** 用户位于首页 Hero
- **WHEN** 用户激活主 CTA
- **THEN** 系统 MUST 将用户导航到站内项目展示区域

#### Scenario: CTA remains operable in both themes
- **GIVEN** 首页处于明亮模式或暗黑模式
- **WHEN** 用户查看或聚焦主 CTA
- **THEN** CTA MUST 保持可识别、可聚焦且可操作

### Requirement: Homepage hero uses static layered technology background
首页 Hero SHALL 使用静态三层背景表达科技感，包含渐变底色、光斑层和轻量粒子感层，并与内容层保持清晰层次。

#### Scenario: Layered background is rendered
- **GIVEN** 用户进入首页
- **WHEN** Hero Section 显示
- **THEN** 页面 MUST 呈现渐变、光斑和轻量粒子感三层静态背景

#### Scenario: Background does not reduce content readability
- **GIVEN** Hero 背景层已经显示
- **WHEN** 用户阅读姓名、职业、简介和 CTA
- **THEN** 背景层 MUST 不影响主要文案和按钮的可读性

### Requirement: Homepage hero uses enhanced static particle background
首页 Hero SHALL 在保留渐变底色和光斑层的同时，增强粒子层的密度或层次感，以强化科技感表达。

#### Scenario: Enhanced particle layer is visible on page load
- **GIVEN** 用户首次进入首页
- **WHEN** Hero Section 完成渲染
- **THEN** 页面 MUST 呈现比当前基线更明显的静态粒子感
- **AND** 粒子层 MUST 继续作为不可交互背景层存在

#### Scenario: Enhanced particles do not reduce readability
- **GIVEN** Hero 背景粒子层已经增强
- **WHEN** 用户阅读 Hero 中的姓名、职业、简介和 CTA
- **THEN** 文案和按钮 MUST 保持清晰可读与可识别

#### Scenario: Enhanced particles remain layered across themes
- **GIVEN** 首页处于明亮模式或暗黑模式
- **WHEN** Hero 增强后的粒子背景显示
- **THEN** 粒子层、光斑层与内容层 MUST 维持清晰分层

### Requirement: Homepage hero supports manual theme switching
首页 Hero SHALL 支持用户在明亮模式与暗黑模式之间手动切换，并在主题切换后同步更新 Hero 的背景、文字和毛玻璃容器表现。

#### Scenario: User switches from light to dark
- **GIVEN** 首页当前处于明亮模式
- **WHEN** 用户触发主题切换
- **THEN** Hero MUST 切换为暗黑模式样式

#### Scenario: User switches from dark to light
- **GIVEN** 首页当前处于暗黑模式
- **WHEN** 用户触发主题切换
- **THEN** Hero MUST 切换为明亮模式样式

#### Scenario: Theme choice persists after reload
- **GIVEN** 用户已经手动切换主题
- **WHEN** 用户刷新页面后再次进入首页
- **THEN** 系统 MUST 保持用户上一次选择的主题

### Requirement: Homepage hero uses glassmorphism content container
首页 Hero SHALL 使用毛玻璃风格容器承载首屏文案与 CTA，在明亮模式和暗黑模式下都提供稳定的对比度和边界感。

#### Scenario: Glass container appears in light theme
- **GIVEN** 首页处于明亮模式
- **WHEN** Hero 内容容器显示
- **THEN** 容器 MUST 具备半透明背景、边框层次和足够的文字对比度

#### Scenario: Glass container appears in dark theme
- **GIVEN** 首页处于暗黑模式
- **WHEN** Hero 内容容器显示
- **THEN** 容器 MUST 具备半透明背景、边框层次和足够的文字对比度
