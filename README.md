# Build with AI — 車輛管理系統工作坊

AI 課程工作坊專案。透過實作一套完整的車輛管理系統，練習如何以 AI 協作開發前端應用程式。

課程講義：[deanlin.net/course/wiwynn](https://deanlin.net/course/wiwynn)

---

## 專案簡介

本專案包含兩個子專案：

| 子專案 | 說明 |
|--------|------|
| 根目錄 | Node.js Agent Skills 練習環境，內建 ESLint + Jest |
| `apps/vehicle-management` | 車輛管理系統 React 前端應用 |

### 車輛管理系統功能

- **登入頁面** — 帳號密碼驗證，區分管理者（admin）與一般使用者（user）
- **儀表板** — 關鍵數據卡片（車輛數、可用數、維修中、員工數）+ 車輛狀態圓餅圖
- **車輛管理** — 所有登入使用者均可查看、新增、編輯、刪除車輛資料
- **員工管理** — 僅管理者可存取，支援完整 CRUD 操作

> 前端使用 **MSW（Mock Service Worker）** 模擬後端 API，無需啟動任何後端服務。

---

## 啟動方式

### 車輛管理系統

```bash
cd apps/vehicle-management
npm install
npm run dev
```

瀏覽器開啟 [http://localhost:5173](http://localhost:5173)

**測試帳號**

| 帳號  | 密碼      | 角色       |
|-------|-----------|------------|
| admin | admin123  | 管理者     |
| user  | user123   | 一般使用者 |

### 根目錄（Agent Skills 練習）

```bash
npm install
npm test          # 執行測試
npm run lint      # 執行 ESLint
```

---

## 技術堆疊

**車輛管理系統（`apps/vehicle-management`）**

- Vite + React 19 + TypeScript 6
- React Router v7
- shadcn/ui + Tailwind CSS v4
- MSW v2（開發模式 mock API）
- Recharts（圖表）
- Sonner（toast 通知）

---

## Agent Skills

專案內建 Skills（位於 `.agents/skills/`），可在 Claude Code 中透過 `/` 指令呼叫：

| Skill | 說明 |
|-------|------|
| `git-smart-commit` | 依功能邏輯自動拆分成多個 conventional commit |
| `git-pr-description` | 根據 branch 差異產生 PR Title 與 Description |
| `gen-test-cases` | 根據選取程式碼自動產生測試案例 |
| `git-branch-name` | 根據變更內容設計 kebab-case branch 名稱 |
| `opsx:propose` | 建立 OpenSpec 變更提案（含所有 artifacts） |
| `opsx:apply` | 依 OpenSpec tasks 實作功能 |
| `opsx:archive` | 歸檔已完成的 OpenSpec 變更 |

---

## 版本控制說明

以下目錄刻意納入版本控制：

- `.claude/` — Claude Code 專案設定、hooks、skills
- `openspec/` — OpenSpec 變更管理紀錄與 spec 文件
