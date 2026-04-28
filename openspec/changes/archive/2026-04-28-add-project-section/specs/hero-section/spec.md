## Requirements

### Requirement: Homepage hero uses enhanced static particle background
首页 Hero SHALL 使用增强后的静态粒子背景表达科技感，在保留渐变底色和光斑层的同时，提升粒子层的密度或层次感。

#### Scenario: Enhanced particle layer is visible on page load
- **GIVEN** 用户首次进入首页
- **WHEN** Hero Section 完成渲染
- **THEN** 页面 MUST 呈现比当前基线更明显的静态粒子感
- **AND** 粒子层 MUST 继续作为不可交互背景层存在

#### Scenario: Enhanced particles do not reduce readability
- **GIVEN** Hero 背景粒子层已经增强
- **WHEN** 用户阅读 Hero 中的姓名、职业、简介和 CTA
- **THEN** 文案和按钮 MUST 保持清晰可读与可识别

### Requirement: Enhanced particle background remains compatible with theme switching
首页 Hero 增强后的粒子背景 SHALL 在明亮模式与暗黑模式下保持统一的视觉风格，并在主题切换时继续满足可读性与层次要求。

#### Scenario: Particle layer remains readable in light theme
- **GIVEN** 首页处于明亮模式
- **WHEN** Hero 增强后的粒子背景显示
- **THEN** 粒子层、光斑层与内容层 MUST 维持清晰分层

#### Scenario: Particle layer remains readable in dark theme
- **GIVEN** 首页处于暗黑模式
- **WHEN** Hero 增强后的粒子背景显示
- **THEN** 粒子层、光斑层与内容层 MUST 维持清晰分层
