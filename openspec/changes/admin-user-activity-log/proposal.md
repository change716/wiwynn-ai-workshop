## Why

目前系統缺乏使用者活動追蹤機制，管理者無法得知誰在何時登入、操作了哪些資源。加入使用者活動紀錄頁面，讓管理者可稽核系統使用情況，提升安全性與可追責性。

## What Changes

- 新增 `/activity-logs` 路由，僅限 admin 存取
- 新增「使用者紀錄」頁面，以表格形式顯示所有使用者活動（登入、登出、CRUD 操作）
- 支援依使用者名稱、動作類型、日期範圍篩選紀錄
- 新增 MSW handler 提供 `/api/activity-logs` GET 端點與對應假資料
- 在導覽列中加入「使用者紀錄」入口（僅 admin 可見）

## Capabilities

### New Capabilities

- `user-activity-log`：使用者活動紀錄的查詢與顯示，包含前端頁面、篩選 UI、MSW handler 與假資料

### Modified Capabilities

- `auth`：登入、登出事件需同步寫入活動紀錄（mock 層模擬，非真實後端呼叫）

## Impact

- **新增檔案**：
  - `apps/vehicle-management/src/pages/UserActivityLog.tsx`（頁面元件）
  - `apps/vehicle-management/src/mocks/data/activityLogs.ts`（假資料 + `ActivityLog` 型別）
  - `apps/vehicle-management/src/mocks/handlers/activityLogs.ts`（MSW handler）
- **修改檔案**：
  - `apps/vehicle-management/src/App.tsx`（新增 `/activity-logs` 路由，套用 AdminRoute）
  - `apps/vehicle-management/src/mocks/browser.ts`（匯入新 handler）
  - 導覽列元件（加入「使用者紀錄」連結，僅 admin 顯示）
- **無外部依賴新增**，使用既有 shadcn/ui Table、Input、Select 元件
