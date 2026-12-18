# AI Agent 全域 MCP 與自動調用規則手冊

本手冊說明如何將 Fullend 設為 **全域 MCP 伺服器**，並加上精簡的 **全域使用規則**，讓 **Antigravity（Desktop / IDE / `agy` CLI）**、**Claude Code** 與 **Claude Desktop** 在任何專案資料夾建立 UI、網頁、動效、3D 或影片前，都會主動查閱 Fullend 的組合配方、`DESIGN.md` 與 `SKILL.md`，而不是直接以預設美感盲寫。

> 重要觀念：在對話中只貼 `D:\MasonAI\Fullend` 資料夾路徑或 `http://127.0.0.1:4330` **不會**自動啟動 MCP。請先完成以下一次性的全域設定。

---

## 1. 設定全域 `fullend` MCP 伺服器

> 建議在 Windows 上使用明確的 `node.exe` 路徑（例如 `C:\\nvm4w\\nodejs\\node.exe` 或 `where node` 查出的完整路徑），避免 GUI 應用程式找不到 `PATH`。

### A. Antigravity（Desktop App / IDE / `agy` CLI 共用）

編輯全域設定檔 `~/.gemini/config/mcp_config.json`（Windows：`C:\Users\<使用者>\.gemini\config\mcp_config.json`）：

```json
{
  "mcpServers": {
    "fullend": {
      "command": "C:\\nvm4w\\nodejs\\node.exe",
      "args": [
        "D:\\MasonAI\\Fullend\\src\\mcp.mjs"
      ]
    }
  }
}
```

- **Antigravity CLI（`agy`）同樣共用 `~/.gemini/config/`**，因此設定一次後，Desktop、IDE 與 `agy` CLI 皆可直接調用 Fullend 的 10 個 MCP 工具與全域規則。

### B. Claude Code（CLI 全域）

編輯 `~/.claude.json` 最外層（**非**單一專案 `projects` 底下）的 `"mcpServers"` 區塊，加入：

```json
"fullend": {
  "type": "stdio",
  "command": "C:\\nvm4w\\nodejs\\node.exe",
  "args": [
    "D:\\MasonAI\\Fullend\\src\\mcp.mjs"
  ],
  "env": {}
}
```

或直接於終端機執行：

```powershell
claude mcp add --scope user fullend -- "C:\nvm4w\nodejs\node.exe" "D:\MasonAI\Fullend\src\mcp.mjs"
```

### C. Claude Desktop（桌面版）

編輯 `%APPDATA%\Claude\claude_desktop_config.json`（Windows：`C:\Users\<使用者>\AppData\Roaming\Claude\claude_desktop_config.json`），於 `"mcpServers"` 內加入：

```json
"fullend": {
  "command": "C:\\nvm4w\\nodejs\\node.exe",
  "args": [
    "D:\\MasonAI\\Fullend\\src\\mcp.mjs"
  ]
}
```

---

## 2. 加入全域使用規則（讓 AI 主動查庫再寫 UI）

光掛上 MCP，AI 仍可能在未提醒時直接用預設樣式寫程式。加上以下精簡規則後，AI 只會在**設計 UI／網頁／動效／3D／影片**時自動觸發（純後端或修 bug 會自動略過）。

### A. Antigravity（Desktop / IDE / `agy` CLI）

建立 `~/.gemini/config/rules/fullend.md`：

```markdown
---
trigger: always_on
description: Use the local Fullend MCP design library before building or redesigning UI, web pages, motion, 3D, or programmatic video.
---

# Fullend Design Library Workflow

When creating or significantly redesigning a UI, web page, dashboard, interactive visual, 3D scene, or programmatic video — and the `fullend` MCP server is available — **do not jump straight into generic default styling**. Follow this workflow first:

1. **Recommend & Align**: Call `fullend` `recommend_stack` with the user's product goal and desired aesthetic (or `list_recipes` / `list_design_styles` if exploring). If the user hasn't specified a visual style yet, briefly propose 1–2 matching recipes / `DESIGN.md` presets or confirm the best fit.
2. **Read Real Design Specs Before Coding**:
   - Read the chosen `DESIGN.md` via `read_source(id: "awesome-design-md", path: "design-md/<style>/DESIGN.md")` to follow its concrete colors, typography, spacing, borders, and surface rules.
   - Read at least 1–2 relevant design/motion skills (e.g. `taste-skill`, `emilkowalski-skills`, `jakubkrehel-skills`, `impeccable`, `mengto-skills`, `motion-design-skill`) via `list_source_files` + `read_source` so you apply concrete anti-AI-slop craft rules instead of generic defaults.
   - When using specialized libraries from the catalog (e.g. `boardui`, `evilcharts`, `paper-shaders`, `holospot`, `motion-canvas`, `remotion`), verify real APIs via `search_library` / `read_source` rather than guessing.
3. **State Adopted Specs**: Before writing UI code, briefly list the `DESIGN.md` preset and key skill rules you are applying.

Skip this workflow for pure backend logic, bug fixes, refactoring, or tasks unrelated to visual, UI, or media design.
```

### B. Claude Code

將上述規則內文（不含 YAML frontmatter）加入 `~/.claude/CLAUDE.md`。

---

## 3. 怎麼叫 AI 調用？（日常提問範例）

完成上述設定並重啟工具後，**不用再貼 `D:\MasonAI\Fullend` 路徑**，只要像平常一樣描述目標即可：

1. **還沒想好風格，請 AI 提案**：
   > 「我想做一個極簡暗黑的 AI Agent 監控儀表板，請先用 Fullend 推薦 2 套風格與工具組合給我選，確認後再開始寫。」
2. **已指定風格，直接開工**：
   > 「幫我做一個 Apple 極簡風的產品落地頁，套用 Fullend 的 `apple` `DESIGN.md` 並搭配 `taste-skill` 與 `emilkowalski-skills` 的規則實作。」
3. **快速確認 AI 有沒有真的連上**：
   > 「請先呼叫 `fullend` 的 `recommend_stack` 並列出你實際讀取到的 `DESIGN.md` 配色與 Skill 規則，再開始寫程式碼。」

---

## 4. 生效與排錯

- **Antigravity / `agy` CLI**：重啟 App 或新開 `agy` session 即可載入 `~/.gemini/config/mcp_config.json` 與 `~/.gemini/config/rules/fullend.md`。
- **Claude Code**：新開 session 後可輸入 `/mcp` 檢查 `fullend` 是否顯示已連線。
- **Claude Desktop**：完全關閉（含系統匣圖示）後重新開啟。
