## Context

当前站点部署在 GitHub Pages，技术栈为 React + Vite。对于这类静态个人品牌站，最基础且最稳定的 SEO 手段通常来自三个方面：`head` 中可被搜索引擎直接读取的元信息、清晰的语义化 HTML 结构，以及明确的爬虫访问策略文件。

从现状来看，首页已经具备 `main`、`header`、`nav`、`section` 和 `article` 等部分语义标签，但 `index.html` 只有默认 `title`，尚无 `description`，项目中也没有 `robots.txt`。因此本次变更的重点不是引入复杂 SEO 系统，而是补足静态站点最基础、最可控的 SEO 与公开索引能力。

用户还提到“社交身份支持”，但当前明确列出的需求仅包括 HTML tags、语义化 HTML 审查和 `robots.txt`。基于“不猜测需求”的规则，本次设计将其收敛为基础可发现性与站点身份表达能力，不额外引入 `og:*`、`twitter:*` 或结构化身份数据。

## Goals / Non-Goals

**Goals:**
- 为首页提供稳定的 HTML `title` 与 `description` 元信息。
- 将语义化 HTML 审查纳入首页与主要 section 的实现约束。
- 提供允许 Google 等通用搜索引擎索引的 `robots.txt`。
- 确保这些能力适配当前 GitHub Pages 的静态部署方式。

**Non-Goals:**
- 不接入 Search Console、Bing Webmaster Tools 或其他站长平台。
- 不生成 `sitemap.xml`。
- 不新增复杂社交分享卡片，如 `Open Graph` 或 `Twitter Card` 元信息。
- 不引入 `JSON-LD`、Person schema 或其他结构化数据。
- 不进行关键词研究、内容策略设计或外链运营。

## Decisions

### 决策 1：基础 SEO 元信息直接定义在静态 HTML 入口

由于站点当前是单页静态站，且首页是主要公开入口，基础 `title` 与 `description` 直接在 `index.html` 中维护最稳定，也最符合静态部署场景。这样无需额外 SEO runtime 方案，即可确保搜索引擎首轮抓取时读到有效元信息。

备选方案：
- 运行时通过 React 动态设置文档标题与描述。优点是灵活；缺点是对静态首页来说复杂度更高，且不如静态入口直接声明稳定。

### 决策 2：语义化 HTML 审查聚焦页面主结构而非逐元素强制替换

本次语义化审查重点关注页面级与 section 级结构，例如 `main`、`header`、`nav`、`section`、`article`、标题层级和可访问名称，而不是要求把所有视觉容器都转换成语义标签。这样能在不破坏现有组件结构的前提下提升可理解性。

备选方案：
- 对所有容器做大规模标签替换。优点是形式上更彻底；缺点是容易引入无收益重构，超出本次基础优化范围。

### 决策 3：robots 策略采用宽松允许索引的静态文件

`robots.txt` 将以静态文件形式部署到站点公开根目录，明确允许通用爬虫抓取全部公开页面。用户特别指定允许 Google 索引，因此策略以“允许”而不是“限制”作为基线，同时不对单一爬虫做特化封锁。

备选方案：
- 不提供 `robots.txt`，依赖默认抓取行为。优点是实现更少；缺点是无法明确表达站点索引意图。
- 仅为 Googlebot 单独配置。优点是针对性更强；缺点是不利于保持对通用搜索引擎一致的公开策略。

## Risks / Trade-offs

- [元信息文案过泛] -> 在实施阶段为 `title` 与 `description` 提供能体现个人品牌站定位的明确文本。
- [语义化审查过度扩张] -> 将范围限制在首页主结构与关键 section，避免无收益重构。
- [robots 文件路径不正确] -> 通过放置到静态资源公开目录，确保构建后可在站点根路径访问。
- [只做基础 SEO 覆盖不足] -> 明确这是第一阶段基础优化，后续如需社交卡片或结构化数据再单独提案。

## Migration Plan

1. 新增 `site-seo` capability，定义元信息、语义化审查和索引策略要求。
2. 盘点首页当前语义结构，标记需要调整或保留的标签用法。
3. 规划首页 `title` 与 `description` 文案，并补充静态入口配置。
4. 新增 `robots.txt`，确保站点构建产物可被搜索引擎读取。
5. 自测页面源码输出与静态文件访问结果，确认未超出基础 SEO 范围。

回滚策略：
- 若语义化调整影响现有样式或锚点行为，可优先保留元信息与 `robots.txt`，将结构调整缩减到最必要范围。
- 若 `robots.txt` 内容存在策略争议，可先保留通用允许配置，再根据后续需求单独细化。

## Phase 1 Audit Notes

### 当前实现盘点

- 首页静态入口位于 `index.html`，当前仅包含默认 `title` `my-website`，尚未提供 `meta name="description"`。
- 首页主结构已具备基础语义 landmarks：`src/App.tsx` 使用 `main`，`src/components/navigation/SiteHeader.tsx` 使用 `header` 与 `nav`，`src/components/hero/HeroSection.tsx` 与 `src/components/projects/ProjectSection.tsx` 使用 `section`，联系区块也以 `section` 承载。
- 当前语义化审查结论是“已有基础结构，可在 Phase 2 做最小必要调整”，避免为形式统一而做大范围标签替换。
- Phase 2 预计影响文件范围为 `index.html`、`public/robots.txt`，以及如有必要时涉及首页 section 结构的 `src/App.tsx`、`src/components/hero/HeroSection.tsx`、`src/components/projects/ProjectSection.tsx`、`src/components/navigation/SiteHeader.tsx`。

### 元信息文案来源策略

- 首页 SEO 文案优先复用现有个人品牌内容，不额外虚构新的品牌名或定位。
- 品牌名来源于 `src/content/hero.ts` 中的 `HERO_COPY.name`。
- 一句话定位来源于 `HERO_COPY.role` 与 `HERO_COPY.intro`，用于组合首页 `title` 与 `description` 的静态文案。
- 由于本次设计已确定基础元信息直接定义在 `index.html`，Phase 2 将采用“静态入口写入文案、与 Hero 文案保持人工同步”的策略，而不引入运行时 SEO 管理方案。

### Out-of-Scope 复核

- 仓库当前不存在 `sitemap.xml`、Search Console 验证文件、结构化数据或复杂社交分享元信息的实现痕迹。
- 本次变更继续严格限定在基础 `title`、`description`、语义化 HTML 审查和 `robots.txt`，不扩展到 `og:*`、`twitter:*`、`JSON-LD` 或站长平台接入。

## Open Questions

- 首页最终用于公开展示的品牌名和一句话定位，是否需要在实施前先确定，以便写入更准确的 `title` 与 `description`？
- “社交身份支持” 后续是否期望扩展到 `Open Graph`、`Twitter Card` 或结构化身份数据？如果需要，建议另开独立变更。
