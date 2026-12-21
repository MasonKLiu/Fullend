# Fullend 實戰提示詞手冊（Prompt Playbook）

> 直接複製下方任一範本，替換 `[中括號]` 內的產品資訊後貼給 AI（Antigravity / Claude Code / Cursor / Codex），即可自動呼叫你的 **Fullend MCP（82 項能力、13 組配方、50+ 品牌 `DESIGN.md`）** 產出高質感介面與作品。

---

## 使用前 3 個黃金筆記

1. **1 個品牌基調 ＋ 2 個視覺亮點**：每次只指定 1 份 `DESIGN.md` 風格（例如 `linear.app`、`apple`、`claude`）搭配最多 2 個主打視覺特效，畫面會最聚焦高級，不會變成特效大雜燴。
2. **強迫 AI 先查真實原始碼**：在提示詞裡寫明「先用 `read_source` 查真實 API 與範例」，避免 AI 憑記憶亂寫過時語法。
3. **一定要保留「Look-and-Fix 視覺自檢」**：要求 AI 建置完後實際開啟預覽、截圖檢查桌面與手機版，並依 `hallmark` / `impeccable` 主動修掉至少一輪破版與 AI 模板感。

---

## 一、網站與產品官網

### 1. 極簡高級感產品官網（Apple / Stripe 質感）
> 適用：SaaS 產品首頁、硬體／軟體發表官網、極簡高轉換 Landing Page

```text
我要打造一個 [產品名稱與一句話介紹，例如：專為工程師設計的本機知識庫工具] 的高質感產品官網。
請透過 Fullend MCP 依以下步驟完成，禁止產出千篇一律的 AI 模板：

1. 風格對齊：
   呼叫 recommend_stack（配方參考 apple-minimal-landing），並從 awesome-design-md 讀取 [apple / stripe / framer 擇一] 的 DESIGN.md，嚴格套用其配色、字體層級、圓角與留白比例。
2. 品味與反 AI-Slop 規則：
   讀取 taste-skill、hallmark、emilkowalski-skills 與 mengto-skills 的核心原則（克制配色、自然層次陰影、明確視覺焦點）。
3. 實作 2 個視覺亮點（請先 read_source 確認寫法）：
   - 核心功能展示：參考 stageshow 範例，用純 React/HTML + CSS 做出 2 張「擬真產品介面互動卡片（Faux Product UI）」，取代空洞的佔位插圖。
   - 捲動與進場動效：參考 gsap-skills 與 motion，加入流暢的錯峰進場與 prefers-reduced-motion 防護。
4. Look-and-Fix 自檢：
   完成後啟動本機預覽並截圖檢查桌面版與手機版，依 impeccable / hallmark 審查清單修正排版、對比度與間距細節後再交付。
```

---

### 2. 電影感 Shader 與前衛流光落地頁
> 適用：AI 新創發表頁、創意活動頁、強調視覺衝擊與光影互動的品牌首頁

```text
我要為 [品牌／產品名稱，例如：新一代即時影音生成平台] 打造一個前衛、具電影感與強烈視覺張力的發表落地頁。
請透過 Fullend MCP 依以下步驟執行：

1. 風格與配方：
   參考 Fullend 的 shader-creative-landing 配方，並從 awesome-design-md 讀取 [runwayml / x.ai / replicate / together.ai 擇一] 的 DESIGN.md 作為暗色高對比視覺規格。
2. 著色器與互動實作（務必先 read_source 查真實 API）：
   - Hero 動態背景：參考 paper-shaders 或 shaders-webgpu（若為純靜態頁請實作流暢 WebGL / CSS GPU 動態光暈背景），保持文字可讀對比。
   - 捲動敘事與特效：參考 gsap-skills、scroll-world 與 toolcraft（例如 liquid-glass 玻璃折射卡片），建立有節奏的捲動章節與微互動。
   - 質感把關：讀取 taste-skill 與 motion-design-skill，避免廉價霓虹紫藍漸層。
3. 視覺自檢與效能：
   確保支援 prefers-reduced-motion、60fps 流暢度，並截圖檢查桌面與行動裝置版面，修正視覺瑕疵一輪。
```

---

### 3. 編輯雜誌風品牌官網／作品集
> 適用：設計工作室、個人作品集、內容媒體、注重字體排版與人文溫度的品牌網站

```text
我要為 [品牌／個人／媒體名稱，例如：獨立數位產品設計工作室] 製作一個編輯雜誌風格的網站。
請透過 Fullend MCP 依以下步驟執行：

1. 風格對齊：
   參考 editorial-brand-site 配方，並從 awesome-design-md 讀取 [airbnb / theverge / wired / notion 擇一] 的 DESIGN.md。
2. 排版與品味規範：
   讀取 jakubkrehel-skills（better-typography、better-ui）、taste-skill 與 hallmark，打造具強烈字體對比（襯線標題＋無襯線內文）、1px 細線分隔與舒適閱讀節奏的版面。
3. 互動細節：
   參考 embla-carousel（作品滑動瀏覽）、motion 與 leonardo（確保色彩對比達 WCAG AA 以上）。
4. 自檢交付：
   完成後截圖審查文字換行、留白比例與無障礙對比，修正至少一輪。
```

---

## 二、SaaS 產品、儀表板與 AI Agent 介面

### 4. 極簡精密 SaaS 儀表板與後台
> 適用：開發者後台、B2B SaaS 管理系統、高密度工作台

```text
我要開發 [產品名稱，例如：雲端 API 流量與計費管理後台] 的 SaaS 儀表板介面。
請透過 Fullend MCP 依以下步驟實作：

1. 風格與配方：
   參考 saas-dashboard-linear 配方，讀取 awesome-design-md 中的 [linear.app / vercel / raycast / supabase 擇一] DESIGN.md。
2. 介面工程規範：
   讀取 emilkowalski-skills、impeccable、hallmark 與 build-dashboard-skill，維持高資訊密度但不雜亂、克制單一強調色與一致的鍵盤操作體驗。
3. 元件與圖表（請先 read_source 確認寫法）：
   - 基礎原語與佈局：參考 shadcn-ui、radix-ui、tailwindcss、lucide。
   - 快捷與回饋：加入 cmdk 風格的 ⌘K 指令面板與 sonner 風格輕量 Toast 通知。
   - 視覺化圖表：參考 evilcharts 與 recharts 實作帶微動畫與清楚 Tooltip 的關鍵指標圖表。
4. 驗收：
   用 axe-core 原則檢查鍵盤焦點與色彩對比，截圖檢查桌面與平板寬度並修正一輪。
```

---

### 5. AI Agent 工作台與多代理對話介面
> 適用：AI 助手、Coding Agent 控制台、多代理協作與 Tool Call 追蹤介面

```text
我要設計一個 [產品名稱，例如：企業級多代理研究與自動化工作台] 的 AI Agent 介面。
請透過 Fullend MCP 依以下步驟實作：

1. 風格與配方：
   參考 ai-agent-workspace 配方，讀取 awesome-design-md 中的 [claude / cursor / warp / opencode.ai 擇一] DESIGN.md。
2. Agent 專用元件參考（請先 read_source 檢視真實設計模式）：
   - 整體工作台與對話輸入框：參考 boardui（chat composer、agent logs、multi-agent workspace）。
   - Agent 執行流與審批節點：參考 affectui（Agent 樹狀圖、Tool Call 狀態卡、Trace 追蹤時間軸、Handoff 與 Approval 審核按鈕）。
   - 思考與微互動：參考 svg-spinners、auto-animate、motion 與 emilkowalski-skills。
3. 核心狀態必須齊全：
   完整做出「思考中（streaming）」、「工具呼叫展開（tool call）」、「等待人工批准（approval gate）」、「錯誤重試」四種真實狀態，並截圖驗收。
```

---

### 6. 資料密集監控看板與商業分析報表
> 適用：BI 分析系統、即時監控中心、財務／營運數據看板

```text
我要製作一個 [主題，例如：電商即時營運與轉換漏斗分析看板]。
請透過 Fullend MCP 依以下步驟實作：

1. 風格與配方：
   參考 data-analytics-console 配方，讀取 awesome-design-md 的 [clickhouse / posthog / sentry / mongodb 擇一] DESIGN.md。
2. 視覺化設計原則：
   先讀取 data-visualization-skill 與 build-dashboard-skill，依資料特性挑選最適合的圖表類型（折線、長條、分布、漏斗），避免誤導比例與過度裝飾。
3. 元件與互動（請先 read_source）：
   - 圖表與表格：參考 evilcharts、recharts 與 boardui，提供時間區間篩選、可排序表格與清晰數值對齊（tabular-nums）。
   - 色彩與無障礙：參考 leonardo 與 axe-core 確保色盲友善與高對比。
4. 驗收：
   以真實感模擬數據渲染，截圖檢查數字截斷、圖例重疊與響應式表現並修正。
```

---

## 三、3D、互動畫布與創意工具

### 7. 3D 互動產品拆解與全息展演頁
> 適用：硬體發表官網、3D 互動產品導覽、收藏級全息卡片／展演頁

```text
我要為 [產品名稱，例如：旗艦降噪耳機／限量數位收藏卡] 製作一個 3D 互動展演頁面。
請透過 Fullend MCP 依以下步驟實作：

1. 風格與配方：
   參考 interactive-3d-showcase 配方，讀取 awesome-design-md 的 [tesla / nvidia / dji / spacex 擇一] DESIGN.md。
2. 3D 與著色器技能（務必先 read_source）：
   - 場景與燈光：讀取 threejs-skills（場景建置、PBR 材質、燈光與 WebGL/WebGPU 規範）與 three-js。
   - 亮點特效（依需求擇 1～2 項）：參考 holospot（物理光學全息燙金／傾斜彩虹反光）、anatomy-reveal（產品爆炸圖拆解與標註）或 react-postprocessing（輝光與景深）。
   - 鏡頭與捲動連動：參考 gsap-skills（ScrollTrigger）與 theatre-js 編排捲動分鏡。
3. 效能與退場機制：
   確保行動裝置降級流暢、支援 prefers-reduced-motion，並截圖確認無黑畫面或破圖。
```

---

### 8. 無限畫布、白板與自訂 AI 創意工具
> 適用：節點流程編輯器、視覺特效產生器、線上設計小工具、協作白板

```text
我要開發一個 [工具名稱與功能，例如：線上圖片雜訊／Dither／ASCII 風格產生器或節點流程白板]。
請透過 Fullend MCP 依以下步驟實作：

1. 風格與配方：
   參考 canvas-whiteboard-tool 配方，讀取 awesome-design-md 的 [figma / miro / webflow / lovable 擇一] DESIGN.md。
2. 核心架構參考（請先 read_source）：
   - 創意工具骨架：參考 toolcraft（縮放平移畫布、圖層與參數面板、曲線／色盤控制、匯出管線，以及內建的 dither-lab / ascii / liquid-glass 等範例）。
   - 畫布與互動：視需求參考 tldraw / excalidraw、dnd-kit（拖曳排序）、floating-ui（浮動工具列）與 cmdk（快捷鍵面板）。
3. 體驗打磨：
   讀取 emilkowalski-skills，確保縮放、拖曳、滑桿即時預覽與快捷鍵操作手感極佳，完成後截圖驗收。
```

---

## 四、簡報、架構圖、品牌 Logo 與影片

### 9. 零依賴高質感 16:9 互動 HTML 簡報
> 適用：產品提案、技術分享、募資 Pitch Deck、單檔可離線播放的網頁簡報

```text
請幫我針對 [簡報主題、對象與頁數，例如：2026 Q4 產品路線圖提案，共 10 頁] 製作一份高質感互動式單檔 HTML 簡報。
請透過 Fullend MCP 依以下步驟執行：

1. 讀取簡報技能：
   先讀取 frontend-slides 與 theme-factory，避免傳統呆板 PPT 樣式；先給我 2～3 個截然不同的視覺方向建議（或直接套用 awesome-design-md 的 [claude / apple / linear.app / notion 擇一] 風格）。
2. 圖表與視覺：
   需要架構或流程頁時，參考 diagram-design 的出版級 inline SVG 規範（1px 細線、克制單一強調色），不要放雜亂的純文字條列。
3. 互動規格：
   單一零依賴 HTML 檔、固定 16:9 比例自動縮放、支援鍵盤左右鍵／空白鍵翻頁、頁碼進度條與流暢過場動畫（支援 prefers-reduced-motion）。
```

---

### 10. 互動式技術架構圖 & 出版級編輯圖表
> 適用：系統架構文件、程式碼庫解析、技術部落格配圖、PRD 流程圖

```text
請幫我把 [貼上系統描述／資料流／或指定要分析的專案路徑] 轉換成高質感技術架構圖。
請透過 Fullend MCP 依以下模式擇一（或兩者都做）：

- 模式 A（可互動探索 HTML）：
  讀取 archify 技能規範，產出單檔互動式技術架構圖 HTML，支援深淺色切換、節點搜尋、點擊高亮上下游依賴路徑，以及匯出 SVG/PNG。
- 模式 B（出版級靜態編輯圖表）：
  讀取 diagram-design 與 data-visualization-skill，產出單檔 HTML + inline SVG（遵守 1px 細線、克制單一強調色、清晰字體層級，徹底拒絕醜陋的預設 Mermaid 圓角方塊）。

完成後請開啟預覽截圖檢查文字是否重疊、箭頭連線是否乾淨，確認無誤再交付。
```

---

### 11. 程式化產品發表影片與教學解說動畫
> 適用：產品 30 秒 Launch Trailer、功能 Demo 短片、技術解說動畫

```text
我要為 [產品名稱與 3 個核心賣點] 製作一支 [15–30 秒] 的程式化產品宣傳／解說動畫。
請透過 Fullend MCP 依以下步驟規劃與實作：

1. 腳本與動效節奏：
   讀取 motion-design-skill 與 remotion-skills，先規劃分鏡表（Hook → 痛點 → 3 個功能展示 → CTA 收尾）與緩動節奏。
2. 技術選型（請先 read_source 查真實寫法）：
   - React 影片管線：使用 remotion（適合 UI 元件動畫與產品 Demo）
   - TypeScript 向量解說：使用 motion-canvas（適合技術原理與流程動畫）
   - HTML 快速影片：使用 hyperframes
   - 進階同步：若有旁白或配樂，參考 whisperx（詞級字幕對齊）、librosa（節拍偵測）與 ffmpeg（最終輸出轉碼）。
3. 先產出可即時預覽的程式碼與渲染指令，確認畫面節奏無誤後再輸出最終影片。
```

---

## 五、現有專案救星：去 AI 味與品牌視覺

### 12. 現有網頁「去 AI 味（Unslop / Redesign）」專修提示詞
> 適用：已經用 AI 做出功能、但畫面看起來很像廉價預設模板的現有網頁

```text
請幫我深度審查並改造這個專案的前端介面（檔案位於 [路徑或 URL]），在不破壞現有商業邏輯與資料串接的前提下，徹底消除「AI 生成模板感（AI Slop）」。
請透過 Fullend MCP 依以下流程執行：

1. 讀取審查與品味基準：
   讀取 hallmark（audit / redesign 規則）、impeccable、emilkowalski-skills 與 jakubkrehel-skills（better-interface / better-typography / better-colors）。
2. 先診斷再動手：
   先啟動本機預覽並截圖檢視現況，條列出 5～8 個具體視覺與互動問題（例如：過重陰影、氾濫漸層、缺乏字體層級、無意義卡片邊框、生硬過場、對比度不足）。
3. 精修重設：
   套用 [指定 awesome-design-md 風格，例如 linear.app / stripe / claude] 的 DESIGN.md 視覺 Token 進行重構，補上細膩的 hover/focus/loading 微互動與無障礙對比。
4. 前後對比驗收：
   修改完畢後再次截圖確認桌面與手機版，確保每個診斷出的問題皆已解決。
```

---

### 13. 品牌 Logo 識別與視覺系統設計
> 適用：新產品從零建立 Logo、色彩系統、字體配對與 `DESIGN.md` 規格書

```text
我要為 [品牌／產品名稱、產業與品牌個性關鍵字，例如：極簡、可靠、開發者導向的雲端資料庫] 建立完整的品牌視覺識別與設計系統。
請透過 Fullend MCP 依以下步驟執行：

1. Logo 與標誌探索：
   讀取 logo-design-skill，先確認品牌簡報與核心隱喻，產出 3 個不同幾何構成方向的純向量 SVG Logo 提案（含深色／淺色／單色／小尺寸 Favicon 測試）。
2. 色彩與無障礙系統：
   參考 leonardo 與 jakubkrehel-skills（better-colors），建立主色、中性色階、語意色（成功／警告／錯誤），並驗證文字對比度符合 WCAG AA/AAA。
3. 產出專案專屬 DESIGN.md：
   參考 design-md 規格，把最終定案的色票、字體比例、圓角、陰影與元件規範寫成一份專案根目錄的 DESIGN.md，方便後續所有頁面一致套用。
```

---

## 六、電影感動態專區（對標 MotionSites 等級特效）

### 14. 電影感捲動敘事與鏡頭穿梭頁（Cinematic Scroll Story）
> 適用：品牌發表主頁、沉浸式故事落地頁（逐字模糊進場 ＋ 捲動控鏡／捲動分鏡 ＋ 無縫轉場）

```text
我要為 [品牌／產品名稱與故事主軸，例如：下一代空間計算眼鏡發表頁] 打造一個電影級的捲動敘事官網。
請透過 Fullend MCP 依以下 4 步實作（對標 MotionSites 電影感品質，嚴禁廉價模板）：

1. 配方與視覺規格：
   套用 Fullend 的 cinematic-scroll-story 配方，並從 awesome-design-md 讀取 [runwayml / apple / tesla / x.ai 擇一] 的 DESIGN.md，嚴格遵守其字體比例、字距（tracking）、暗色層次與對比度。
2. 電影感動態實作（務必先 read_source 查真實 API）：
   - 標題動效：實作「逐字模糊浮現（Word-by-Word Blur Reveal）」進場，搭配精準緩動曲線（cubic-bezier / spring）。
   - 捲動敘事分鏡：參考 gsap-skills（ScrollTrigger pinning + scrub）與 scroll-world 的捲動驅動結構，規劃 3 個無縫章節（01 Intro → 02 Deep Dive → 03 Reveal），底部附上極簡章節進度條。
   - 氛圍動態背景：參考 paper-shaders 或純 GPU 動態光暈層，避免單調純黑死板背景。
3. 品味把關：
   讀取 taste-skill、hallmark 與 motion-design-skill，確保每個動效都有敘事目的且支援 prefers-reduced-motion。
4. Look-and-Fix 自檢：
   啟動本機預覽，截圖檢查桌面與手機版的捲動章節與文字可讀性，主動修正一輪後交付。
```

---

### 15. 液態玻璃與景深視差展演頁（Liquid Glass & Depth Lookbook）
> 適用：精品／時尚 Lookbook、創意作品集、重視材質折射與景深層次的視覺網站

```text
我要為 [品牌／作品集名稱，例如：前衛工業設計與數位藝術作品集] 打造一個「液態玻璃 ＋ 景深視差」風格的視覺展演頁。
請透過 Fullend MCP 依以下步驟實作：

1. 配方與風格：
   套用 liquid-glass-lookbook 配方，讀取 awesome-design-md 中的 [apple / framer / stripe / airbnb 擇一] DESIGN.md。
2. 材質與景深動效（務必先 read_source）：
   - 液態玻璃與全息質感：參考 toolcraft 內的 liquid-glass 範例與 holospot（物理光學傾斜反光／全息邊框高光），搭配 backdrop-filter、內發光細邊框與細膩游標追蹤光澤。
   - 景深視差輪播（Depth Carousel）：參考 embla-carousel ＋ gsap-skills ＋ motion，做出前後景縮放、3D 微傾與平滑慣性滑動的作品卡片展演。
   - 排版與細節打磨：讀取 mengto-skills（beautiful-shadows）、jakubkrehel-skills（better-typography）與 impeccable。
3. 視覺自檢：
   確保毛玻璃文字在各種背景光澤下皆具高對比度、支援 prefers-reduced-motion，並截圖驗收修正一輪。
```

---

### 16. 懸浮島嶼電影感 SaaS 發表頁（Floating-Island Cinematic SaaS Hero）
> 適用：頂級 AI／開發者軟體首頁（流光背景 ＋ 多層懸浮互動 UI 島嶼卡片 ＋ 細膩微互動）

```text
我要為 [軟體／AI 產品名稱，例如：即時協作與多代理部署平台] 打造一個「懸浮島嶼（Floating-Island）」電影感 SaaS 發表頁。
請透過 Fullend MCP 依以下步驟實作：

1. 配方與品牌規範：
   套用 floating-island-saas-hero 配方，讀取 awesome-design-md 的 [linear.app / vercel / raycast / stripe 擇一] DESIGN.md。
2. 核心視覺與互動實作（務必先 read_source）：
   - 流光背景舞台：參考 paper-shaders 或克制的暗色極光層作為 Hero 舞台底層。
   - 多層懸浮產品島嶼：參考 stageshow 寫法，製作 3 張懸浮在空間中的「擬真互動產品介面小卡」（例如即時延遲卡、動態折線圖／指令面板、即時同步狀態膠囊），具錯峰浮現、不同相位的微幅懸浮感與游標互動回饋。
   - 元件與品味把關：參考 shadcn-ui、magic-ui、emilkowalski-skills、hallmark 與 gsap-skills。
3. Look-and-Fix 驗收：
   建置完畢後開啟預覽截圖檢查桌面與手機版，並以 axe-core 與 hallmark 標準確認對比度、鍵盤操作與零 AI 模板感後交付。
```

---

## 七、3D 動畫片廠與立體視覺專區

### 17. YouTube 風格 3D/2D 解說與產品發表影片（`explainer-video`）
> 適用：零 API 影片費、用純 Three.js / WebGL / Canvas 產出 1080p MP4（132 套風格：Kurzgesagt、Vox、3Blue1Brown、SaaS 3D Launch、CLI Demo）

```text
請透過 Fullend MCP 讀取 explainer-video 的 README 與 styles/ 規範，
幫我以 [kurzgesagt-cosmos / vox-halftone / llm-transformer-3d / SaaS 3D Launch 擇一] 風格，
製作一支 [30 秒] 介紹 [你的主題或產品] 的 3D/2D 解說動畫。

要求：
1. 先規劃分鏡腳本、鏡頭節奏與旁白字幕（確保文字與數據清晰無重疊）。
2. 優先採用純 Three.js / WebGL / Canvas 程式碼實作，並提供本機輸出 1080p MP4（含旁白與音效）的完整渲染步驟。
3. 若需字幕對齊或後製轉檔，可搭配 Fullend 內的 whisperx 與 ffmpeg。
```

---

### 18. 手工立體紙藝風格場景、官網與短影音（`papercraft`）
> 適用：立體故事書 Landing Page、從地面沿折線展開的 3D 微縮世界、9:16 Reel / 16:9 動畫

```text
請透過 Fullend MCP 讀取 papercraft（skills/papercraft/SKILL.md 與 references/），
幫我以手工立體紙藝（Pop-up Papercraft）風格製作一個 [場景或產品，例如：獨立烘焙坊的立體故事書官網／從地面折疊升起的海港小鎮 Three.js 場景]。

要求：
1. 套用紙藝材質與物理細節：霧面紙卡、切邊高光、沿折線展開的鉸鏈升起動畫、環境染色柔影與移軸微距景深。
2. 全部以程式碼與本機素材完成（不依賴付費模型帳號）。
3. 若需輸出成影片，請依 papercraft 內的 capture.py 規範支援 [16:9 / --size reel 9:16 / 4k 擇一] 匯出。
```

---

### 19. 閉環視覺自我進化 3D 互動場景（`dream-loop`）
> 適用：追求極致光影與畫面完成度的 60fps Three.js 互動場景、等軸測世界或網頁遊戲 Demo

```text
請透過 Fullend MCP 讀取 dream-loop 的完整流程規範，搭配 threejs-skills 與 three-js，
用「生圖夢想目標 → 寫出 Three.js 互動場景 → 瀏覽器截圖與獨立 Critic 比對修正」的閉環迴圈，
幫我打造一個 60fps 的 3D 互動網頁場景：[描述你的場景，例如：等軸測視角、雨後反光石板地的奇幻古老圖書館，支援滑鼠拖曳旋轉與滾輪縮放]。

要求：
1. 先產出高水準目標概念圖作為視覺標竿，再動手寫 Three.js 程式碼（不依賴外部下載大型素材）。
2. 每輪實作完成後實際開啟瀏覽器截圖，對照目標圖逐項挑出光影、材質、構圖或比例落差並持續迭代修正，直到畫面達標。
```

---

## 附錄：快速選型對照表

| 我現在想做… | 推薦配方（`recipes.json`） | 推薦 `DESIGN.md` 風格 | 必點核心工具 ID |
| :--- | :--- | :--- | :--- |
| 極簡高質感產品官網 | `apple-minimal-landing` | `apple`、`stripe`、`framer` | `taste-skill`、`hallmark`、`stageshow`、`gsap-skills` |
| 電影感流光／特效首頁 | `shader-creative-landing` | `runwayml`、`x.ai`、`replicate` | `paper-shaders`、`shaders-webgpu`、`scroll-world`、`toolcraft` |
| 電影感捲動敘事與鏡頭穿梭 | `cinematic-scroll-story` | `runwayml`、`apple`、`tesla` | `scroll-world`、`gsap-skills`、`paper-shaders`、`hallmark` |
| 液態玻璃與景深視差展演 | `liquid-glass-lookbook` | `apple`、`framer`、`stripe` | `toolcraft`、`holospot`、`embla-carousel`、`mengto-skills` |
| 懸浮島嶼電影感 SaaS 首頁 | `floating-island-saas-hero` | `linear.app`、`vercel`、`raycast` | `stageshow`、`paper-shaders`、`emilkowalski-skills`、`hallmark` |
| SaaS 儀表板／後台 | `saas-dashboard-linear` | `linear.app`、`vercel`、`raycast` | `shadcn-ui`、`evilcharts`、`cmdk`、`build-dashboard-skill` |
| AI Agent 對話／控制台 | `ai-agent-workspace` | `claude`、`cursor`、`warp` | `boardui`、`affectui`、`svg-spinners`、`sonner` |
| 企業數據分析看板 | `data-analytics-console` | `clickhouse`、`posthog`、`sentry` | `data-visualization-skill`、`evilcharts`、`recharts`、`leonardo` |
| 3D 互動產品拆解頁 | `interactive-3d-showcase` | `nvidia`、`tesla`、`dji` | `three-js`、`threejs-skills`、`holospot`、`anatomy-reveal`、`papercraft`、`dream-loop` |
| 畫布／白板／創意工具 | `canvas-whiteboard-tool` | `figma`、`miro`、`webflow` | `toolcraft`、`tldraw`、`excalidraw`、`dnd-kit` |
| 互動 HTML 簡報／品牌 | `presentation-visual-kit` | `claude`、`notion`、`airbnb` | `frontend-slides`、`logo-design-skill`、`canvas-design` |
| 系統架構圖／編輯圖表 | `architecture-editorial-diagrams` | `stripe`、`linear.app`、`notion` | `archify`、`diagram-design`、`data-visualization-skill` |
| 產品宣傳／教學影片 | `programmatic-product-video` | `vercel`、`linear.app`、`apple` | `explainer-video`、`remotion`、`motion-canvas`、`hyperframes`、`ffmpeg` |
