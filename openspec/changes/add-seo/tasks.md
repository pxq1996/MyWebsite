## Phase 1. 规范与范围确认

- [x] 1.1 定义 `site-seo` capability，补齐基础元信息、语义化 HTML 审查和 `robots.txt` 要求
- [x] 1.2 盘点当前首页 `head` 配置与语义化结构，确认需要调整的入口文件与组件范围
- [x] 1.3 明确 `title` 与 `description` 的文案来源或占位策略
- [x] 1.4 复核 out-of-scope，确认不包含 `sitemap.xml`、Search Console 和复杂社交卡片

## Phase 2. 基础 SEO 实现

- [x] 2.1 更新 `index.html`，补充首页基础 `title` 与 `description`
- [x] 2.2 审查并修正首页顶层与关键 section 的语义化 HTML 结构
- [x] 2.3 新增 `robots.txt`，明确允许搜索引擎抓取与索引公开页面

## Phase 3. 验证与收尾

- [x] 3.1 运行 lint、test 和 build，修复 SEO 基础优化引入的问题
- [x] 3.2 自测页面源码中的 `title`、`description` 与 `robots.txt` 可访问性
- [x] 3.3 复核语义化结构未破坏现有导航、锚点与主题切换体验
- [x] 3.4 复核 out-of-scope，确认未引入 `sitemap.xml`、结构化数据或复杂社交分享元信息
