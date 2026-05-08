## Why

企業需要一套集中管理車輛與員工資料的 Web 系統，目前依賴 Excel 或手動記錄，缺乏權限控管與即時數據視覺化，導致管理效率低落且容易出錯。

## What Changes

- 新增登入頁面，支援帳號密碼驗證，區分管理者（admin）與一般使用者（user）角色
- 新增首頁儀表板，顯示車輛數量、員工數、可用車輛等關鍵指標卡片，以及車輛狀態分佈圖表
- 新增車輛管理頁，支援車輛清單檢視、新增、編輯、刪除操作
- 新增員工管理頁，僅管理者角色可存取，支援員工清單檢視、新增、編輯、刪除操作
- 使用 MSW (Mock Service Worker) 模擬後端 API 回應，無需真實後端即可運作

## Capabilities

### New Capabilities

- `auth`: 登入驗證與角色控制（admin/user），包含 JWT-like token 儲存與 protected route
- `dashboard`: 首頁儀表板，顯示關鍵數據卡片與車輛狀態圖表
- `vehicle-management`: 車輛 CRUD 操作，所有已登入使用者皆可存取
- `employee-management`: 員工 CRUD 操作，僅管理者可存取
- `mock-api`: MSW handler 模擬 REST API，提供車輛與員工資料

### Modified Capabilities

（無既有 spec 需修改）

## Impact

- 新建 React 前端專案，使用 Vite + React + TypeScript
- UI 元件採用 shadcn/ui（Magic UI 基礎），搭配 Tailwind CSS
- 圖表使用 Recharts 或 shadcn/ui 內建 chart 元件
- MSW 於 development 模式攔截 API 請求
- 路由使用 React Router v6，protected route 依角色控制存取
- 無真實後端依賴，mock 資料定義於 MSW handlers
