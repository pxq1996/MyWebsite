## Requirements

### Requirement: Homepage provides an about section for personal branding
首页 SHALL 提供一个 `关于我` 区域，用于展示站点主理人的个人形象、简介信息和品牌标识，作为个人品牌站的核心介绍模块之一。

#### Scenario: About section is visible on the homepage
- **GIVEN** 用户进入首页
- **WHEN** 页面完成渲染并继续浏览主要内容
- **THEN** 用户 MUST 能看到一个明确标识为 `关于我` 的介绍区域

#### Scenario: About section remains usable on narrow screens
- **GIVEN** 用户在窄屏设备上访问首页
- **WHEN** `关于我` 区域以移动端布局显示
- **THEN** 照片、简介和品牌标签 MUST 保持完整可读
- **AND** 用户 MUST 不需要横向滚动即可浏览该区块的核心内容

### Requirement: About section uses a photo-left and bio-right layout
首页 `关于我` 区域 SHALL 在桌面端使用左侧个人照片、右侧个人简介的双栏结构，以承载个人品牌展示内容。

#### Scenario: Desktop layout shows photo on the left and bio on the right
- **GIVEN** 用户在桌面端查看首页 `关于我` 区域
- **WHEN** 区域完成渲染
- **THEN** 用户 MUST 在左侧看到一张个人照片
- **AND** 用户 MUST 在右侧看到个人简介内容

#### Scenario: Layout stacks vertically on narrow screens
- **GIVEN** 用户在窄屏设备上查看 `关于我` 区域
- **WHEN** 双栏布局不再适合当前视口
- **THEN** 页面 MUST 将照片和简介改为纵向堆叠显示
- **AND** 核心信息 MUST 仍然保持完整可读

### Requirement: About section displays three biography paragraphs
首页 `关于我` 区域 SHALL 在个人照片右侧展示 3 段个人简介文字，用于描述站点主理人的身份、方向或品牌表达。

#### Scenario: Three biography paragraphs are rendered
- **GIVEN** 用户查看 `关于我` 区域的简介部分
- **WHEN** 简介内容完成渲染
- **THEN** 页面 MUST 展示 3 段彼此独立的个人简介文字

#### Scenario: Biography remains readable across themes
- **GIVEN** 首页处于明亮模式或暗黑模式
- **WHEN** 用户阅读 `关于我` 区域的 3 段简介
- **THEN** 简介文字 MUST 保持清晰可读

### Requirement: About section shows the brand tag below the biography
首页 `关于我` 区域 SHALL 在个人简介下方展示品牌标签，标签文案 MUST 为 `赋范空间`。

#### Scenario: Brand tag is rendered below the biography
- **GIVEN** 用户查看 `关于我` 区域
- **WHEN** 个人简介显示完成
- **THEN** 用户 MUST 在简介下方看到品牌标签 `赋范空间`

#### Scenario: Brand tag remains visible in both themes
- **GIVEN** 首页处于明亮模式或暗黑模式
- **WHEN** `关于我` 区域的品牌标签显示
- **THEN** 标签文字和容器 MUST 保持可识别

### Requirement: About section excludes contact form functionality
首页 `关于我` 区域 SHALL 不包含联系表单、表单提交流程或其他需要用户输入并提交的联系能力。

#### Scenario: No contact form is shown
- **GIVEN** 用户浏览 `关于我` 区域
- **WHEN** 用户查看该区块中的内容与操作元素
- **THEN** 页面 MUST 不展示 `联系我` 表单或任何输入字段

#### Scenario: No submission flow is introduced
- **GIVEN** `关于我` 区域已经接入首页
- **WHEN** 用户与该区块交互
- **THEN** 系统 MUST 不要求用户填写并提交联系信息
