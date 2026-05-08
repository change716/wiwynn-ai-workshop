# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 專案結構

這是一個 AI 課程工作坊專案，包含兩個獨立的子專案：

```
/                             ← 根目錄：Node.js Agent Skills 練習專案
├── src/skills/               ← Agent skill 範例（echo.js 等）
├── openspec/                 ← OpenSpec 變更管理系統
│   ├── config.yaml           ← schema 設定（目前使用 spec-driven）
│   ├── specs/                ← 各 capability 的主 spec 檔案
│   └── changes/archive/      ← 已歸檔的變更記錄
└── apps/vehicle-management/  ← React 前端應用（獨立子專案）
```

## 指令

### 根目錄（Node.js 工具專案）

```bash
npm run lint          # ESLint 檢查
npm test              # Jest 測試（使用 --experimental-vm-modules）
npm run test:watch    # 監聽模式測試
```

pre-commit hook 會並行執行 lint + test，兩者都必須通過才能 commit。

### apps/vehicle-management（React 前端）

```bash
cd apps/vehicle-management

npm run dev           # 啟動 Vite dev server（port 5173）
npm run build         # tsc -b 型別檢查 + vite build
npm run lint          # ESLint 檢查
```

## apps/vehicle-management 架構

**技術堆疊**：Vite + React 19 + TypeScript 6 + React Router v7 + shadcn/ui (base-nova) + Tailwind CSS v4 + MSW v2 + Recharts

### 資料流與 MSW

所有 API 請求在 dev 模式下由 MSW Service Worker 攔截，無需真實後端。資料以 in-memory array 存放：

- `src/mocks/data/vehicles.ts` — 車輛資料 + `Vehicle` 型別
- `src/mocks/data/employees.ts` — 員工資料 + `Employee` 型別
- `src/mocks/handlers/` — auth / vehicles / employees REST handlers
- `src/mocks/browser.ts` — 組合所有 handlers 並匯出 `worker`

MSW 在 `src/main.tsx` 中以 `import.meta.env.DEV` 判斷是否啟動。CRUD 操作直接 mutate in-memory array，重整頁面後資料重置為初始值（workshop 場景下可接受）。

### 認證

`src/contexts/AuthContext.tsx` 提供全域 `user`、`login`、`logout`。登入狀態持久化於 `localStorage`（key: `auth`，值為 `{ token, role, username }`）。

預設帳號：
| username | password  | role  |
|----------|-----------|-------|
| admin    | admin123  | admin |
| user     | user123   | user  |

### 路由與權限

`App.tsx` 使用 nested route 實現雙層 guard：

```
/login               → 公開
/dashboard           → ProtectedRoute（需登入）
/vehicles            → ProtectedRoute（需登入）
/employees           → ProtectedRoute + AdminRoute（需 role=admin）
```

`ProtectedRoute`：未登入 → `/login`
`AdminRoute`：非 admin → `/dashboard`

### UI 元件

使用 shadcn/ui（`components.json` style: `base-nova`），元件位於 `src/components/ui/`。新增元件用：

```bash
cd apps/vehicle-management
npx shadcn@latest add <component-name>
```

路徑別名 `@/` 對應 `src/`（在 `vite.config.ts` 與 `tsconfig.app.json` 中設定）。

## OpenSpec 變更流程

此專案使用 `openspec` CLI（schema: `spec-driven`）管理功能開發流程：

```bash
openspec new change "<name>"          # 建立新變更
openspec status --change "<name>"     # 查看進度
openspec instructions <artifact> --change "<name>" --json  # 取得撰寫指引
openspec list                         # 列出所有 active changes
```

artifact 建立順序：`proposal` → `design` + `specs` → `tasks`

完成實作後執行 `/opsx:archive` 歸檔，歸檔前可選擇將 delta specs 同步至 `openspec/specs/`。

已完成的變更存放於 `openspec/changes/archive/`，主 specs 存放於 `openspec/specs/<capability>/spec.md`。
