## Why

系統目前對所有使用者操作（車輛、員工 CRUD）與認證事件（登入/登出）皆無留存紀錄，管理者無法事後追查「誰在何時異動了什麼資料」。Audit Log（稽核紀錄）強調**不可竄改的操作痕跡**，每筆記錄包含異動前後的資料快照，滿足可追責（accountability）與稽核（auditability）需求。

## What Changes

- 新增 `/audit-log` 路由，僅 admin 可存取
- 新增稽核紀錄頁面，以表格顯示所有稽核事件，每筆含：
  - 操作者（username、role）
  - 動作類型（`LOGIN`、`LOGOUT`、`LOGIN_FAILED`、`CREATE`、`UPDATE`、`DELETE`）
  - 資源類型與 ID（`vehicle` / `employee` / `session`）
  - 時間戳記（ISO 8601，顯示為本地時間）
  - **異動快照**（`UPDATE` 事件額外顯示 before/after 欄位比對）
- 支援依 username（模糊）、action、resource type、日期範圍篩選
- 在導覽列加入「稽核紀錄」連結，僅 admin 可見
- 新增 MSW handler `GET /api/audit-logs` 與對應假資料

## Capabilities

### New Capabilities

- `audit-log`：稽核紀錄的資料模型、MSW handler、查詢篩選 UI 與前端頁面；包含 UPDATE 事件的 before/after 快照顯示

### Modified Capabilities

- `auth`：`/audit-logs` 路由須受 `ProtectedRoute` + `AdminRoute` 雙層保護，並納入未登入與非 admin 的重導向規則

## Impact

- **新增檔案**：
  - `apps/vehicle-management/src/mocks/data/auditLogs.ts`（`AuditLog` 型別 + 假資料）
  - `apps/vehicle-management/src/mocks/handlers/auditLogs.ts`（MSW GET handler）
  - `apps/vehicle-management/src/pages/AuditLog.tsx`（頁面元件）
- **修改檔案**：
  - `apps/vehicle-management/src/App.tsx`（新增 `/audit-log` 路由）
  - `apps/vehicle-management/src/mocks/browser.ts`（註冊新 handler）
  - 導覽列元件（加入「稽核紀錄」連結）
- **無新增外部依賴**，UPDATE 的 before/after 以 shadcn `Table` 內嵌小表格或 tooltip 顯示
