## ADDED Requirements

### Requirement: Homepage provides a fixed top navigation bar
首页 SHALL 提供一个固定在页面顶部的导航栏，在用户滚动页面时始终保持可见，并在左侧显示个人 logo 或名字，右侧显示 `首页`、`项目`、`联系我` 三个导航项。

#### Scenario: Navigation bar is visible after page load
- **GIVEN** 用户首次进入首页
- **WHEN** 页面完成渲染
- **THEN** 页面顶部 MUST 显示固定导航栏
- **AND** 导航栏左侧 MUST 显示个人 logo 或名字
- **AND** 导航栏右侧 MUST 显示 `首页`、`项目`、`联系我` 三个导航项

#### Scenario: Navigation remains usable on narrow screens
- **GIVEN** 用户在窄屏设备上访问首页
- **WHEN** 固定导航栏显示
- **THEN** 左侧品牌标识与右侧三个导航项 MUST 仍然可见或可操作
- **AND** 系统 MUST 不使用多级下拉菜单来承载这些导航项

### Requirement: Navigation links scroll smoothly to in-page sections
首页导航栏 SHALL 使用站内锚点在单页中切换内容，用户点击 `首页`、`项目`、`联系我` 任一导航项时，系统 MUST 平滑滚动到对应的 section，并避免固定导航遮挡目标内容。

#### Scenario: User navigates to project section
- **GIVEN** 首页存在 `项目` section
- **WHEN** 用户点击导航栏中的 `项目`
- **THEN** 页面 MUST 平滑滚动到 `项目` section
- **AND** `项目` section 的标题或主要内容 MUST 不被固定导航遮挡

#### Scenario: User navigates back to homepage section
- **GIVEN** 用户当前位于首页较下方区域
- **WHEN** 用户点击导航栏中的 `首页`
- **THEN** 页面 MUST 平滑滚动回首页顶部对应的首屏 section

#### Scenario: Target section is unavailable
- **GIVEN** 某个导航项对应的 section 在当前页面中不存在
- **WHEN** 用户点击该导航项
- **THEN** 系统 MUST 不发生页面报错或跳转到错误位置
- **AND** 当前页面中的其他导航项 MUST 继续可用

### Requirement: Navigation uses blurred background styling during scrolling
首页顶部导航栏 SHALL 在滚动状态下使用半透明背景与背景模糊效果，增强与页面内容层之间的视觉分层，并在亮色模式与暗色模式下保持可读性。

#### Scenario: Navigation gains blur after user scrolls
- **GIVEN** 用户位于首页顶部初始位置
- **WHEN** 用户向下滚动页面并进入内容浏览状态
- **THEN** 导航栏 MUST 呈现背景模糊与半透明效果
- **AND** 导航栏文字与交互项 MUST 保持清晰可读

#### Scenario: Navigation remains readable in dark theme
- **GIVEN** 首页处于暗黑模式
- **WHEN** 导航栏显示默认状态或滚动增强状态
- **THEN** 导航栏背景、边框和文字对比度 MUST 保持可识别
