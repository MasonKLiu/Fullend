# 2026-11 設計工程 Skills、UI 元件與動效專案收錄說明

評估與整合日期：2026-11-30。本批共從 5 篇 X 精選貼文（73 項次、去重後 58 個獨立項目）中篩選出 **20 個高度契合 Fullend 定位的公開 GitHub 專案**，以 `source-index-only` 模式納入來源管理、文件索引與 Agent 登錄；不自動安裝第三方套件或啟動外部服務。

---

## 收錄清單（20 項）

### A. 設計工程與抗 AI Slop 技能（`skills`，6 項）

| ID | 名稱 | 上游來源 | 授權狀態 | 建議用途 |
| --- | --- | --- | --- | --- |
| `emilkowalski-skills` | Emil Design Engineering Skills | [emilkowalski/skills](https://github.com/emilkowalski/skills) | 見 `LICENSE` | 設計工程原則、動畫審查（`improve-animations`）、流暢介面（`apple-design`） |
| `taste-skill` | Taste Skill | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 見 `LICENSE` | 反 AI Slop 審美方向與前端版面藝術指導 |
| `jakubkrehel-skills` | Better UI Skills | [jakubkrehel/skills](https://github.com/jakubkrehel/skills) | 見 `LICENSE` | 介面細節打磨（`better-ui`、字體排版、色彩與無障礙） |
| `impeccable` | Impeccable | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Apache-2.0 | 介面質感詞彙、審查（`audit`/`critique`）、響應式調適（`adapt`） |
| `vercel-agent-skills` | Vercel Agent Skills | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | 根目錄未附 LICENSE（先作本地參考） | 官方 `web-design-guidelines` 網頁介面與可用性規範 |
| `mengto-skills` | MengTo Design Skills | [MengTo/Skills](https://github.com/MengTo/Skills) | 見 `LICENSE` | 設計師導向技能（含 `beautiful-shadows` 自然層次陰影） |

### B. UI 元件原語、互動與無障礙稽核（`components` / `automation`，8 項）

| ID | 名稱 | 上游來源 | 授權狀態 | 建議用途 |
| --- | --- | --- | --- | --- |
| `radix-ui` | Radix UI Primitives | [radix-ui/primitives](https://github.com/radix-ui/primitives) | MIT | 無障礙、無預設樣式 React UI 原語（`shadcn/ui` 底層） |
| `floating-ui` | Floating UI | [floating-ui/floating-ui](https://github.com/floating-ui/floating-ui) | MIT | Tooltip、Popover、Dropdown 浮動定位 |
| `cmdk` | cmdk | [pacocoursey/cmdk](https://github.com/pacocoursey/cmdk) | 見 `LICENSE.md` | 快速可組合的 React 指令面板（Command Menu） |
| `sonner` | Sonner | [emilkowalski/sonner](https://github.com/emilkowalski/sonner) | MIT | 高質感 React Toast 通知元件 |
| `embla-carousel` | Embla Carousel | [davidjerleke/embla-carousel](https://github.com/davidjerleke/embla-carousel) | MIT | 輕量無依賴、流暢手勢滑動輪播庫 |
| `dnd-kit` | dnd kit | [clauderic/dnd-kit](https://github.com/clauderic/dnd-kit) | 見 `LICENSE` | 支援鍵盤無障礙的 React 拖曳排序工具包 |
| `recharts` | Recharts | [recharts/recharts](https://github.com/recharts/recharts) | MIT | 基於 React 與 D3 的互動式資料視覺化圖表庫 |
| `axe-core` | axe-core | [dequelabs/axe-core](https://github.com/dequelabs/axe-core) | MPL-2.0 | 自動化 WCAG / a11y 無障礙規則檢測引擎 |

### C. 網頁動態、程式化影片與 SVG 素材（`motion` / `video` / `assets`，6 項）

| ID | 名稱 | 上游來源 | 授權狀態 | 建議用途 |
| --- | --- | --- | --- | --- |
| `motion` | Motion | [motiondivision/motion](https://github.com/motiondivision/motion) | MIT | 現代網頁與 React 動態核心庫（原 Framer Motion） |
| `motion-canvas` | Motion Canvas | [motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas) | 見 `LICENSE` | 以 TypeScript 撰寫程式化向量動畫與解說影片 |
| `animejs` | Anime.js | [juliangarnier/anime](https://github.com/juliangarnier/anime) | MIT | 輕量通用 JS 動畫引擎（DOM、SVG、時間軸、Stagger） |
| `auto-animate` | AutoAnimate | [formkit/auto-animate](https://github.com/formkit/auto-animate) | MIT | 零設定、單行加入即可過渡 DOM 版面變動 |
| `lottie-web` | Lottie Web | [airbnb/lottie-web](https://github.com/airbnb/lottie-web) | MIT | 網頁端原生渲染 After Effects / Lottie 向量動畫 |
| `svg-spinners` | SVG Spinners | [n3r4zzurr0/svg-spinners](https://github.com/n3r4zzurr0/svg-spinners) | 見 `LICENSE` | 零依賴輕量純 SVG 載入與思考狀態動效圖示集 |

---

## 排除原則與未收錄項目摘要

1. **已存在於 Fullend（12 項）**：`ui-ux-pro-max`、`penpot`、`shadcn-ui`、`tailwindcss`、`lucide`、`magic-ui`、`frontend-design`、`three-js`、`theatre-js`、`remotion` / `remotion-skills`、`manim`、`ffmpeg`。
2. **超出定位或巨型原生引擎**：`Blender`、`Godot`（C/C++ 巨型原始碼不適合前端 Agent RAG 檢索；Blender 已改由 `scenario-blender-skills` 覆蓋）、`Babylon.js`（與 `Three.js` 高度重疊）。
3. **重疊度高或維護度偏低**：`CreateJS/TweenJS`、`Proton`、`Ola`、`Shifty`、`Lume`、`Storybook`、`Playwright`（已有 `agent-browser`）、`React Spring` / `use-gesture` / `Rive` / `Flubber` / `Vivus` / `LDRS` / `PixiJS` / `p5.js` / `Konva` / `Two.js` / `Matter.js` / `gifenc`。
4. **非公開 GitHub 來源**：僅提供網頁服務或無法確認公開 GitHub repo 之項目（如 `thinkui.xyz`、`uizze.com`、`libraries.dev/skill`）。

---

## 建議搭配工作流程

- **高品質 Web UI 開發**：`taste-skill` + `emilkowalski-skills` + `shadcn-ui` + `radix-ui` + `tailwindcss` + `sonner` + `cmdk` + `recharts`。
- **AI 介面微互動與思考動效**：`motion` / `animejs` + `auto-animate` + `svg-spinners` + `emilkowalski-skills`（`improve-animations`）。
- **介面品質與無障礙驗收**：`impeccable` + `vercel-agent-skills` + `jakubkrehel-skills` + `axe-core` + `agent-browser`。
- **程式化教學／產品解說影片**：`motion-canvas` / `remotion` / `manim` → `ffmpeg`。
