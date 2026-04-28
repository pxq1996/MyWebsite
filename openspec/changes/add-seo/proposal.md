## Why

当前个人品牌站已经具备基础首页内容与单页浏览结构，但站点对搜索引擎和外部平台的可理解性仍然偏弱。首页 `index.html` 目前只有默认的 `title`，缺少 `description` 等基础元信息，也还没有 `robots.txt` 来明确告知爬虫该站点允许被索引。

同时，虽然现有页面已经使用了部分语义化标签，但还没有把“语义化 HTML 审查”纳入明确的规范能力，难以保证后续新增 section 时持续维持对搜索引擎和辅助技术友好的结构。补齐这部分基础 SEO 约束后，站点将更适合作为个人品牌站的长期公开入口。

## What Changes

- 为站点补充基础 HTML `head` 元信息要求，至少覆盖 `title` 与 `description`。
- 将首页语义化 HTML 审查纳入规范，要求主要页面结构优先使用合适的语义标签承载。
- 新增 `robots.txt` 要求，明确允许通用搜索引擎爬虫访问和索引站点公开页面。
- 将以上能力约束到可验收的 OpenSpec capability 中，便于后续 apply 与验证。
- 明确本次仅做基础 SEO 优化与索引支持，不扩展为复杂搜索运营配置。

## Capabilities

### New Capabilities
- `site-seo`: 定义站点基础 SEO 元信息、语义化 HTML 审查与 `robots.txt` 索引策略要求。

## Impact

- 受影响范围主要包括 `index.html`、首页顶层语义结构、公共静态文件目录与部署产物。
- 需要审查现有首页与 section 容器，确保主要内容结构使用合适的语义标签而非纯展示型容器。
- 需要新增可被部署到站点根目录的 `robots.txt` 文件，以适配 GitHub Pages 的静态发布方式。
- 不涉及关键词策略、Search Console 验证、sitemap 生成、复杂社交分享卡片或结构化数据接入。
