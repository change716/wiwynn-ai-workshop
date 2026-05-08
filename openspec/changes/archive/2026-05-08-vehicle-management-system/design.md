## Context

本系統為全新 React 前端專案，採用 Vite 建置工具、TypeScript、shadcn/ui 元件庫與 Tailwind CSS。無真實後端，以 MSW (Mock Service Worker) 在 browser 層攔截 fetch 請求，模擬 REST API。系統須支援兩種角色（admin / user），並透過 React Router protected route 實現頁面存取控制。

## Goals / Non-Goals

**Goals:**
- 建立可運作的 SPA，包含登入、儀表板、車輛管理、員工管理四個頁面
- Role-based access control：employee 管理頁僅 admin 可進入
- MSW handlers 提供完整 CRUD mock API（vehicles、employees、auth）
- shadcn/ui 元件構成一致的 UI 風格，儀表板圖表使用 shadcn chart（Recharts 封裝）
- localStorage 儲存登入 token，頁面刷新後維持登入狀態

**Non-Goals:**
- 真實後端 API 或資料庫
- 多語言（i18n）支援
- 自動化測試（unit / e2e）
- 部署至生產環境

## Decisions

### D1：技術堆疊選擇
**決定**：Vite + React 18 + TypeScript + React Router v6 + shadcn/ui + Tailwind CSS + MSW v2

**理由**：
- Vite 啟動快，適合 workshop 環境
- shadcn/ui 已整合 Radix UI + Tailwind，開箱即用且風格一致
- MSW v2 支援 `http` handlers，Service Worker 攔截不需後端
- React Router v6 loader/outlet pattern 適合 protected route

**捨棄**：Create React App（已過時）、Axios（使用原生 fetch + MSW 足夠）

---

### D2：認證機制（Mock）
**決定**：MSW handler 驗證帳密後回傳 `{ token, role }`，token 存於 localStorage；AuthContext 全域提供 `user` 與 `logout`

**理由**：
- 最小實作，不需 JWT library
- localStorage 讓刷新後狀態持久，符合使用者期待
- AuthContext + useAuth hook 讓各元件取用角色資訊

**捨棄**：sessionStorage（刷新即登出體驗差）

預設帳號：
| 帳號 | 密碼 | 角色 |
|------|------|------|
| admin | admin123 | admin |
| user | user123 | user |

---

### D3：路由結構與 Protected Route
**決定**：
```
/ → 重導向至 /dashboard（已登入）或 /login（未登入）
/login
/dashboard
/vehicles
/employees  ← adminOnly，一般使用者導回 /dashboard
```
Protected route 以 `<Outlet>` wrapper 實作，讀取 AuthContext 判斷。

---

### D4：MSW Mock 資料層
**決定**：handlers 定義於 `src/mocks/handlers/`，初始資料定義於 `src/mocks/data/`（in-memory array），CRUD 操作直接修改 array。

**理由**：最簡單的有狀態 mock，不需 indexedDB 或 localStorage。

---

### D5：儀表板圖表
**決定**：使用 shadcn/ui 的 `<ChartContainer>` + Recharts `BarChart` 顯示車輛狀態分佈（可用 / 維修中 / 已報廢）

**理由**：shadcn chart 已封裝 Recharts，主題色與 shadcn 一致，無需額外安裝。

## Risks / Trade-offs

- **MSW 重整後資料重設** → 接受此限制（workshop 情境下可容忍）；若需持久化可改用 localStorage 儲存 mock 資料，但增加複雜度
- **Token 無真實驗證** → 任何人可偽造 localStorage token；workshop 情境可接受，生產環境需改用真實 auth
- **shadcn/ui 需手動 add 元件** → 建立時需執行多次 `npx shadcn@latest add`，納入 setup task
- **TypeScript strict mode** → 可能增加初期開發摩擦，但有助後續維護；設定 `strict: true`

## Migration Plan

1. 初始化 Vite 專案並安裝依賴
2. 設定 Tailwind + shadcn/ui
3. 設定 MSW v2（`npx msw init public/`）
4. 依序實作：Auth → Layout/Router → Dashboard → Vehicles → Employees
5. 驗證所有頁面與角色控制正確運作

## Open Questions

（無）
