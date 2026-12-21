# Fullend · Agent Design Library

本機設計與影音專案庫：**82 個能力項目、78 個上游 GitHub repo**，提供正體中文管理介面、MCP stdio 工具、REST API、本地文件索引（RAG）與多供應商 AI 連接，讓 AI Coding Agent 在設計介面、製作動效與影音時能直接查閱真實原始碼與高質感設計技能。

- 可直接複製貼給 AI 使用的 19 大場景實戰提示詞手冊（含電影感動態與 3D 動畫片廠專區）見 [docs/PROMPT-PLAYBOOK.md](docs/PROMPT-PLAYBOOK.md)。
- 2026-11 影音資源收錄判斷與授權說明見 [docs/MOTION-MEDIA.md](docs/MOTION-MEDIA.md)。
- 2026-11 設計工程 Skills、UI 元件與動效精選收錄見 [docs/CURATED-2026-11.md](docs/CURATED-2026-11.md)。
- AI Agent 全域 MCP 設定（Antigravity / `agy` CLI / Claude Code / Claude Desktop）與自動調用規則見 [docs/AGENT-SETUP.md](docs/AGENT-SETUP.md)。
- 所有已下載專案之 commit、授權檔與建置腳本清冊見 [docs/PROJECTS.md](docs/PROJECTS.md)。

> 註：所有項目皆採 `source-index-only` 納入來源管理與文件檢索，不會自動安裝第三方執行環境、模型權重或啟動付費服務。Fullend 摘要與介面使用正體中文，上游原始檔案維持原文；搜尋結果中標註 `[Fullend 正體中文摘要]`（`kind: catalog-summary`）為本地整理摘要，並非上游原文。

---

## 快速開始與使用方法

### 1. 環境需求與啟動管理介面

需要 **Node.js 22 以上**與 **Git**。Fullend 本身只使用 Node 內建模組，**不需執行 `npm install`**。

```powershell
cd D:\MasonAI\Fullend
npm run sync   # 首次使用或新增項目後，下載尚未存在的上游 repo（shallow clone）
npm start      # 啟動本機服務（或執行 ./start.ps1）
```

開啟瀏覽器前往 `http://127.0.0.1:4330`（服務僅監聽本機，請勿直接暴露至公網）。

### 2. 常用維護與操作指令

```powershell
npm run sync               # 下載尚未存在的 repo；既有 checkout 不會被覆寫
npm run sync -- --update   # 明確更新 upstream（僅允許 fast-forward）
npm run doctor             # 重建 data/inventory.json 與 docs/PROJECTS.md
npm run build              # 為所有已登錄項目建立 adapters/ manifests 與工具 schema
npm run index              # 重建本地文件檢索索引（data/chunks.jsonl）
npm test                   # 執行本機自動化測試（不呼叫付費 AI）
npm run scaffold -- my-app emilkowalski-skills shadcn-ui motion lucide
```

### 3. 建立起始框架（Scaffold）

從專案庫挑選想參考的 Skills、元件或動效庫，快速產生包含 `index.html`、`DESIGN.md`、`AGENTS.md` 與 `fullend.context.json` 的起始框架（輸出於 `generated/`）：

```powershell
# 查詢所有可用的 DESIGN.md 風格範本（來自 awesome-design-md）
npm run scaffold -- --list-styles

# 查詢所有預先整理好的風格與產品組合配方（catalog/recipes.json）
npm run scaffold -- --list-recipes

# 範例：直接套用組合配方（自動帶入對應的 DESIGN.md 與工具清單）
npm run scaffold -- my-dashboard --recipe saas-dashboard-linear

# 範例：套用 Vercel 風格 DESIGN.md + 高質感 React UI + 微互動
npm run scaffold -- my-dashboard --style vercel emilkowalski-skills taste-skill shadcn-ui radix-ui recharts sonner motion

# 範例：程式化教學／產品影片
npm run scaffold -- product-demo motion-canvas motion-design-skill ffmpeg
```

> 起始框架不會自動安裝第三方依賴；Agent 會依據 `fullend.context.json` 中的本地原始碼路徑、README 與授權條款，在目標專案中完成整合。

### 4. 連接 AI Agent（MCP）

將以下設定加入支援 MCP 的客戶端（如 Claude Code、Cursor、Codex、Antigravity），即可從任意工作目錄呼叫 Fullend：

```json
{
  "mcpServers": {
    "fullend": {
      "command": "node",
      "args": ["D:/MasonAI/Fullend/src/mcp.mjs"]
    }
  }
}
```

提供 10 個 MCP 工具：`list_projects`、`get_project`、`list_design_styles`、`list_recipes`、`recommend_stack`、`search_library`、`list_source_files`、`read_source`、`create_starter`、`library_status`（採 stdio JSON-RPC，不代理遠端第三方 MCP）。設定範例見 `integrations/mcp.json` 與 `integrations/codex.toml`。

### 5. REST API 與外部 RAG 匯出

服務啟動於 `http://127.0.0.1:4330` 後，可透過 HTTP 存取相同能力：

```text
GET  /api/projects
GET  /api/design-styles?q=vercel
GET  /api/recipes
GET  /api/recommend?goal=極簡暗黑儀表板&style=linear
GET  /api/status
GET  /api/search?q=accessibility&project=frontend-design
GET  /api/source?id=emilkowalski-skills&path=README.md
GET  /api/export
GET  /api/tools
POST /api/tools/call        {"name":"search_library","arguments":{"query":"shadows"}}
POST /api/index             {}
POST /api/scaffold          {"name":"demo","designStyle":"vercel","projectIds":["lucide","motion"]}
POST /api/repositories/add  {"url":"https://github.com/owner/repo","category":"components"}
GET  /api/providers
GET  /api/models?provider=ollama
POST /api/generate          {"providerId":"ollama","model":"YOUR_MODEL","prompt":"Hello","effort":"default"}
```

- `GET /api/export`（對應 `data/chunks.jsonl`）每行含 `id, project, path, commit, sourceUrl, offset, text`，可直接 embedding 匯入 Qdrant、Chroma、pgvector 等向量資料庫。
- AI 供應商金鑰請複製 `.env.example` 為 `.env` 於本機設定（支援 OpenAI、Claude、Gemini、Ollama、LM Studio 及可選本機 CLI `FULLEND_ENABLE_CLI=1`）。

---

## 專案庫完整清單（82 項）

### 設計工程與 Agent Skills（`skills`，21 項）

| ID | 名稱 | 上游 Repo | 說明 |
| --- | --- | --- | --- |
| `ui-ux-pro-max` | UI UX Pro Max | `nextlevelbuilder/ui-ux-pro-max-skill` | UI 風格、配色、字體與 UX 設計指南 |
| `frontend-design` | Frontend Design | `anthropics/skills` (`skills/frontend-design`) | 前端視覺與介面實作技能 |
| `canvas-design` | Canvas Design | `anthropics/skills` (`skills/canvas-design`) | 海報與靜態視覺創作技能 |
| `pptx` | PowerPoint | `anthropics/skills` (`skills/pptx`) | 簡報建立、編輯與檢查技能 |
| `theme-factory` | Theme Factory | `anthropics/skills` (`skills/theme-factory`) | 文件、簡報及網站主題 |
| `stitch-skills` | Stitch Skills | `google-labs-code/stitch-skills` | Stitch 設計工作流程與 Agent 技能 |
| `emilkowalski-skills` | Emil Design Engineering Skills *(新增)* | `emilkowalski/skills` | 設計工程原則、`improve-animations`、`apple-design` 流暢介面技能 |
| `taste-skill` | Taste Skill *(新增)* | `Leonxlnx/taste-skill` | 反 AI Slop 審美與前端視覺藝術指導技能 |
| `jakubkrehel-skills` | Better UI Skills *(新增)* | `jakubkrehel/skills` | 細緻介面打磨（`better-ui`、字體排版、色彩與無障礙） |
| `impeccable` | Impeccable *(新增)* | `pbakaus/impeccable` | 前端質感審查、響應式調適（`adapt`）與介面精修技能 |
| `vercel-agent-skills` | Vercel Agent Skills *(新增)* | `vercel-labs/agent-skills` | Vercel 官方 Agent 技能集（含 `web-design-guidelines`；無根目錄 LICENSE，先作本地參考） |
| `mengto-skills` | MengTo Design Skills *(新增)* | `MengTo/Skills` | 設計師導向技能（含 `beautiful-shadows` 自然層次陰影） |
| `archify` | Archify *(新增)* | `tt-a1i/archify` | 程式碼／構想編譯為互動式技術架構圖 HTML 技能 |
| `diagram-design` | Diagram Design *(新增)* | `cathrynlavery/diagram-design` | 54 種出版級編輯風格圖表設計技能（HTML + inline SVG） |
| `frontend-slides` | Frontend Slides *(新增)* | `zarazhangrui/frontend-slides` | 零依賴、帶動效 16:9 網頁 HTML 簡報製作技能 |
| `hallmark` | Hallmark *(新增)* | `Nutlope/hallmark` | 反 AI-Slop 設計品味引擎與自動化 `sloplint` 審查技能 |
| `scroll-world` | Scroll World *(新增)* | `oso95/scroll-world` | Apple 風格捲動驅動影片穿梭 Landing Page 技能與輕量捲動引擎 |
| `data-visualization-skill` | Anthropic Data Visualization *(新增)* | `anthropics/knowledge-work-plugins` (`data/skills/data-visualization`) | Anthropic 官方資料視覺化圖表選型與無障礙設計技能 |
| `build-dashboard-skill` | Anthropic Build Dashboard *(新增)* | `anthropics/knowledge-work-plugins` (`data/skills/build-dashboard`) | Anthropic 官方單檔互動 HTML 儀表板設計技能 |
| `logo-design-skill` | Logo Design Skill *(新增)* | `kaankiziltug/logo-design-skill` | 專業 Logo 與品牌標誌設計技能（簡報至向量交付） |
| `stageshow` | Stageshow *(新增)* | `benjitaylor/skills` (`stageshow`) | React + CSS 擬真產品介面插畫與游標互動展示卡片技能 |

### UI 元件原語與樣式系統（`components` / `styling` / `specification`，17 項）

| ID | 名稱 | 上游 Repo | 說明 |
| --- | --- | --- | --- |
| `shadcn-ui` | shadcn/ui | `shadcn-ui/ui` | 可自主管理原始碼的 React UI 元件 |
| `astryx` | Astryx | `meta/astryx` | Meta 設計系統 |
| `magic-ui` | Magic UI | `magicuidesign/magicui` | 動畫與互動 React 元件 |
| `radix-ui` | Radix UI Primitives *(新增)* | `radix-ui/primitives` | 無障礙、無預設樣式 React UI 元件原語（shadcn/ui 底層） |
| `floating-ui` | Floating UI *(新增)* | `floating-ui/floating-ui` | Tooltip、Popover、Dropdown 浮動定位核心庫 |
| `cmdk` | cmdk *(新增)* | `pacocoursey/cmdk` | 快速可組合的 React 指令面板（Command Menu） |
| `sonner` | Sonner *(新增)* | `emilkowalski/sonner` | 高質感 React Toast 通知元件 |
| `embla-carousel` | Embla Carousel *(新增)* | `davidjerleke/embla-carousel` | 輕量無依賴、流暢手勢滑動輪播庫 |
| `dnd-kit` | dnd kit *(新增)* | `clauderic/dnd-kit` | 模組化且支援無障礙的 React 拖曳排序工具包 |
| `recharts` | Recharts *(新增)* | `recharts/recharts` | 基於 React 與 D3 的互動式資料視覺化圖表庫 |
| `evilcharts` | EvilCharts *(新增)* | `legions-developer/evilcharts` | shadcn/ui 風格高質感動畫圖表元件庫（Recharts / ECharts） |
| `boardui` | BoardUI *(新增)* | `BoardUI/boardui` | 專為 AI Agent 介面與資料密集儀表板設計的 React 元件系統 |
| `affectui` | AffectUI *(新增)* | `flohoeller/affectui` | 專為 AI Agent 執行介面打造的 React 元件庫（Agent 樹、Tool Call、Trace、Approval） |
| `tailwindcss` | Tailwind CSS | `tailwindlabs/tailwindcss` | Utility-first CSS 框架 |
| `leonardo` | Leonardo | `adobe/leonardo` | 依對比度建立無障礙色彩系統 |
| `design-md` | DESIGN.md | `google-labs-code/design.md` | 設計系統與視覺識別規格 |
| `awesome-design-md` | Awesome DESIGN.md *(新增)* | `VoltAgent/awesome-design-md` | 知名品牌與網站風格的 DESIGN.md 視覺設計系統範本精選集 |

### 動態設計與網頁微互動（`motion`，10 項）

| ID | 名稱 | 上游 Repo | 說明 |
| --- | --- | --- | --- |
| `motion` | Motion *(新增)* | `motiondivision/motion` | 現代網頁與 React 動態函式庫本體（原 Framer Motion） |
| `motion-ai-kit` | Motion AI Kit | `motiondivision/ai-kit` | CSS 彈簧動畫、文件檢索與動態效能分析（部分需 Motion+） |
| `motion-design-skill` | 動態設計技能 | `LottieFiles/motion-design-skill` | 動態時序、緩動、編排與介面動畫原則 |
| `animejs` | Anime.js *(新增)* | `juliangarnier/anime` | 輕量通用 JS 動畫引擎（DOM、SVG、時間軸與交錯節奏） |
| `auto-animate` | AutoAnimate *(新增)* | `formkit/auto-animate` | 零設定、單行自動平滑過渡 DOM 版面變動 |
| `lottie-web` | Lottie Web *(新增)* | `airbnb/lottie-web` | 網頁端原生渲染 After Effects / Lottie 向量動畫 |
| `gsap` | GSAP 動畫時間軸 | `greensock/GSAP` | 網頁動畫、捲動互動與時間軸編排（採 GSAP 自訂授權） |
| `gsap-skills` | GSAP Official Skills *(新增)* | `greensock/gsap-skills` | GSAP 官方 Agent 技能集（Core、ScrollTrigger、Timeline、外掛） |
| `hairline` | Hairline 互動線條圖形 | `lucasmarkes/hairline` | 從概念或 SVG 建立可互動的線條圖形 |
| `vfx-js` | VFX-JS 網頁特效 | `fand/vfx-js` | 為網頁元素加入故障、發光與扭曲 GPU 特效 |

### 3D 與視覺特效（`three-d`，13 項）

| ID | 名稱 | 上游 Repo | 說明 |
| --- | --- | --- | --- |
| `three-js` | Three.js | `mrdoob/three.js` | 網頁 3D 場景、材質、鏡頭與動畫引擎 |
| `theatre-js` | Theatre.js | `theatre-js/theatre` | 視覺化時間軸與場景關鍵影格編輯 |
| `react-postprocessing` | React 後製效果 | `pmndrs/react-postprocessing` | React Three Fiber 場景輝光、景深與後製效果 |
| `three-quarks` | Three.quarks 粒子特效 | `Alchemist0823/three.quarks` | Three.js 粒子系統、軌跡與視覺特效 |
| `anatomy` | Anatomy 等軸測圖形 | `wheresryan22/anatomy` | 以機械構造解釋系統的等軸測互動圖形 |
| `anatomy-reveal` | Anatomy Reveal 產品拆解 | `annnguyentt/anatomy-reveal-skill` | 產品爆炸圖、互動拆解頁面與揭示動畫 |
| `scenario-blender-skills` | Scenario Blender 技能集合 | `scenario-labs/skills` | Blender 建模、材質、動畫與 Agent 工作流程 |
| `paper-shaders` | Paper Shaders *(新增)* | `paper-design/shaders` | 零依賴 WebGL / Canvas 網頁著色器庫與 React 動態背景元件 |
| `shaders-webgpu` | Shaders (WebGPU) *(新增)* | `shader-effects-inc/shaders` | WebGPU 著色器渲染引擎與 200+ 跨框架可組合著色器元件 |
| `holospot` | HoloSpot *(新增)* | `dmitrykurash/holospot` | Three.js 物理光學全息燙金、閃卡與彩虹繞射材質 |
| `threejs-skills` | Three.js Skills *(新增)* | `cloudai-x/threejs-skills` | Three.js 專屬 Agent 技能集（WebGL / WebGPU TSL、材質、著色器與動畫） |
| `papercraft` | Papercraft *(新增)* | `xikhar/papercraft` | 手工立體紙藝（Pop-up Papercraft）風格網頁、互動場景與動畫技能 |
| `dream-loop` | Dream Loop *(新增)* | `achimala/dream-loop` | 結合 Three.js / Blender 與閉環 Subagent 審查打造高擬真 3D 場景技能 |

### 動畫與程式化影片（`video`，6 項）

| ID | 名稱 | 上游 Repo | 說明 |
| --- | --- | --- | --- |
| `motion-canvas` | Motion Canvas *(新增)* | `motion-canvas/motion-canvas` | 以 TypeScript 撰寫程式化向量動畫與即時預覽渲染影片 |
| `remotion` | Remotion React 影片 | `remotion-dev/remotion` | 以 React 元件組合、預覽與渲染影片（商用須核對授權） |
| `remotion-skills` | Remotion 官方技能 | `remotion-dev/skills` | 以 React 建立影片的 Agent 技能與實作指南 |
| `hyperframes` | HyperFrames HTML 影片 | `heygen-com/hyperframes` | 以 HTML 建立影片並提供 Agent 製作流程 |
| `manim` | Manim 數學動畫 | `ManimCommunity/manim` | 數學方程式、圖表與教學解說動畫 |
| `explainer-video` | Explainer Video *(新增)* | `doorlessai/explainer-video` | 以 Three.js / WebGL / Canvas 生成 3D/2D 解說與產品發表影片（132 套模板） |

### 聲音、圖像與渲染交付（`audio` / `media` / `rendering`，5 項）

| ID | 名稱 | 上游 Repo | 說明 |
| --- | --- | --- | --- |
| `audiocraft` | AudioCraft 音樂與音效 | `facebookresearch/audiocraft` | 研究用音樂、音效生成（模型權重為非商業授權） |
| `librosa` | librosa 音訊分析 | `librosa/librosa` | 節拍、音高與音訊特徵分析，供動畫同步使用 |
| `whisperx` | WhisperX 字幕對齊 | `m-bain/whisperX` | 語音辨識、詞級時間對齊與說話者分離 |
| `rembg` | rembg | `danielgatis/rembg` | 圖像背景移除工具與 Python 套件 |
| `ffmpeg` | FFmpeg 編碼與交付 | `FFmpeg/FFmpeg` | 影音轉碼、合成、濾鏡與輸出交付 |

### 畫布、設計平台、MCP、圖示與自動化驗證（`canvas` / `application` / `mcp` / `assets` / `automation`，10 項）

| ID | 名稱 | 上游 Repo | 說明 |
| --- | --- | --- | --- |
| `penpot` | Penpot | `penpot/penpot` | 開源協作設計平台 |
| `excalidraw` | Excalidraw | `excalidraw/excalidraw` | 手繪圖表與線框圖 |
| `tldraw` | tldraw | `tldraw/tldraw` | 無限畫布 SDK（正式部署前確認授權） |
| `toolcraft` | Toolcraft *(新增)* | `pixel-point/toolcraft` | 用 AI 打造自訂設計工具的開源框架（畫布、圖層、曲線、時間軸） |
| `magic-mcp` | Magic MCP | `21st-dev/magic-mcp` | 21st UI 元件搜尋與生成 MCP |
| `figma-context-mcp` | Figma Context MCP | `GLips/Figma-Context-MCP` | 將 Figma 設計上下文提供給 Agent |
| `lucide` | Lucide | `lucide-icons/lucide` | 一致性開源 SVG 圖示庫 |
| `svg-spinners` | SVG Spinners *(新增)* | `n3r4zzurr0/svg-spinners` | 零依賴輕量純 SVG 載入與思考狀態動效圖示集 |
| `agent-browser` | Agent Browser | `vercel-labs/agent-browser` | 瀏覽器自動化與畫面檢查 CLI |
| `axe-core` | axe-core *(新增)* | `dequelabs/axe-core` | 自動化網頁無障礙（WCAG / a11y）規則與檢測引擎 |

---

## 目錄結構

| 路徑 | 內容 |
| --- | --- |
| `catalog/projects.json` | 去重後的能力登錄與正體中文說明（67 項） |
| `catalog/recipes.json` | 10 套常見風格與產品組合配方（對應 `DESIGN.md` 與分層工具） |
| `catalog/providers.json` | AI 供應商及可擴充連接設定 |
| `repos/` | 58 個上游 Git shallow checkout（gitignored，由 `npm run sync` 下載） |
| `adapters/` | 由 `npm run build` 產生的各專案 Agent manifest 與工具 schema |
| `data/` | `repos.lock.json`、`inventory.json`、`chunks.jsonl`（gitignored，由本機產生） |
| `docs/` | `PROJECTS.md`、`MOTION-MEDIA.md`、`CURATED-2026-11.md`、`VALIDATION.md` |
| `src/` | REST、MCP、AI 轉接與索引程式 |
| `public/` | 正體中文管理介面 |
| `integrations/` | MCP JSON 與 Codex TOML 設定範例 |
| `generated/` | 由 `npm run scaffold` 新建的起始框架 |

---

## 授權與注意事項

- 請勿將 `repos/` 內的第三方原始碼混入 Fullend 本身授權；重用或散布任一專案前請務必確認各上游目錄內的 `LICENSE` 檔案。
- API、雲端渲染、模型下載與部分套件（如 GSAP、Remotion、Motion+、tldraw、AudioCraft 權重）各有獨立授權或收費條款，請勿假設所有項目皆為免費商用。
