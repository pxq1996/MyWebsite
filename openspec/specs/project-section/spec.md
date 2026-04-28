## Requirements

### Requirement: Homepage provides a project showcase section below Hero
首页 SHALL 在 Hero Section 下方提供一个 `项目展示区`，作为首页主要作品内容入口，并可通过站内锚点稳定访问。

#### Scenario: Project section appears below Hero
- **GIVEN** 用户进入首页
- **WHEN** 页面完成渲染并继续向下浏览
- **THEN** 用户 MUST 在 Hero Section 下方看到 `项目展示区`
- **AND** 该区块 MUST 可以作为首页中 `项目` 导航目标被访问

#### Scenario: Project section remains usable on narrow screens
- **GIVEN** 用户在窄屏设备上访问首页
- **WHEN** `项目展示区` 以移动端布局显示
- **THEN** 项目卡片 MUST 保持完整可读和可操作
- **AND** 用户 MUST 不需要横向滚动即可浏览单个项目卡片的核心信息

### Requirement: Project cards expose core portfolio information
首页项目展示区 SHALL 使用卡片式布局展示项目，且每个项目卡片 MUST 包含项目截图、项目名称、项目见解和 GitHub 链接。

#### Scenario: Project card shows required fields
- **GIVEN** 用户查看任一项目卡片
- **WHEN** 卡片完成渲染
- **THEN** 用户 MUST 看到该项目的截图、名称、见解文案和 GitHub 链接

#### Scenario: User opens a project's GitHub link
- **GIVEN** 用户位于 `项目展示区`
- **WHEN** 用户激活某个项目卡片中的 GitHub 链接
- **THEN** 系统 MUST 将用户导航到该项目对应的 GitHub 仓库地址

### Requirement: Homepage shows at least four projects
首页项目展示区 SHALL 至少展示 4 个项目，确保访客能够在首页直接浏览一组代表性作品。

#### Scenario: Four or more projects are visible
- **GIVEN** 首页项目展示区已经渲染
- **WHEN** 用户浏览该区块
- **THEN** 页面 MUST 呈现不少于 4 个项目卡片

#### Scenario: Additional projects do not reduce baseline visibility
- **GIVEN** 系统配置了超过 4 个项目
- **WHEN** 首页项目展示区显示这些项目
- **THEN** 页面 MUST 仍然满足至少展示 4 个项目的要求
- **AND** 已显示项目的基础信息 MUST 保持可读

### Requirement: Project cards provide lightweight hover feedback
首页项目卡片 SHALL 在鼠标悬浮时提供轻量微特效，以增强交互反馈，但不得妨碍项目信息阅读和 GitHub 链接操作。

#### Scenario: Hover effect appears on desktop
- **GIVEN** 用户在支持悬浮的设备上浏览项目卡片
- **WHEN** 鼠标悬浮到项目卡片上
- **THEN** 卡片 MUST 呈现明确但轻量的视觉反馈

#### Scenario: Hover effect does not block interactions
- **GIVEN** 项目卡片已处于悬浮状态
- **WHEN** 用户尝试点击卡片中的 GitHub 链接
- **THEN** 链接 MUST 仍然可见且可操作
