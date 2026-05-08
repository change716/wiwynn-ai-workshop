## 1. 專案初始化

- [x] 1.1 建立 Vite + React + TypeScript 專案（`npm create vite@latest`）
- [x] 1.2 安裝基礎依賴：react-router-dom、msw、tailwindcss、recharts
- [x] 1.3 初始化 Tailwind CSS 設定（`tailwind.config.js`）
- [x] 1.4 初始化 shadcn/ui（`npx shadcn@latest init`）
- [x] 1.5 新增所需 shadcn 元件：button、input、card、dialog、table、form、badge、chart
- [x] 1.6 初始化 MSW（`npx msw init public/`）

## 2. MSW Mock API

- [x] 2.1 建立 `src/mocks/data/` 目錄，定義初始車輛與員工 in-memory 資料陣列
- [x] 2.2 建立 `src/mocks/handlers/auth.ts`，實作 POST /api/auth/login handler
- [x] 2.3 建立 `src/mocks/handlers/vehicles.ts`，實作車輛 CRUD handlers（GET/POST/PUT/DELETE）
- [x] 2.4 建立 `src/mocks/handlers/employees.ts`，實作員工 CRUD handlers
- [x] 2.5 建立 `src/mocks/browser.ts`，匯出 setupWorker 並組合所有 handlers
- [x] 2.6 在 `src/main.tsx` 中於 development 模式啟動 MSW worker

## 3. 認證與路由

- [x] 3.1 建立 `src/contexts/AuthContext.tsx`，提供 user、login、logout 方法
- [x] 3.2 實作 AuthContext login：呼叫 POST /api/auth/login，儲存 token 與 role 至 localStorage
- [x] 3.3 實作 AuthContext 初始化：頁面載入時從 localStorage 還原登入狀態
- [x] 3.4 建立 `src/components/ProtectedRoute.tsx`：未登入重導向 /login
- [x] 3.5 建立 `src/components/AdminRoute.tsx`：非 admin 重導向 /dashboard
- [x] 3.6 在 `src/App.tsx` 設定 React Router 路由：/login、/dashboard、/vehicles、/employees

## 4. 登入頁面

- [x] 4.1 建立 `src/pages/LoginPage.tsx`，使用 shadcn Card + Form 元件
- [x] 4.2 實作表單驗證（username、password 為必填）
- [x] 4.3 串接 AuthContext login，成功後導向 /dashboard
- [x] 4.4 顯示登入失敗錯誤訊息（帳號或密碼錯誤）

## 5. 主版面與導覽列

- [x] 5.1 建立 `src/components/Layout.tsx`，包含側邊導覽列與主內容區域
- [x] 5.2 側邊列顯示導覽連結：儀表板、車輛管理、員工管理（僅 admin 可見員工管理）
- [x] 5.3 側邊列底部顯示當前使用者資訊與登出按鈕

## 6. 儀表板頁面

- [x] 6.1 建立 `src/pages/DashboardPage.tsx`
- [x] 6.2 實作 4 張數據卡片（總車輛數、可用車輛、維修中、員工總數），各自呼叫對應 API
- [x] 6.3 實作車輛狀態分佈 BarChart，使用 shadcn ChartContainer + Recharts

## 7. 車輛管理頁面

- [x] 7.1 建立 `src/pages/VehiclesPage.tsx`，呼叫 GET /api/vehicles 並渲染資料表格
- [x] 7.2 表格欄位：車牌號碼、廠牌、型號、狀態（Badge）、登記日期、操作按鈕
- [x] 7.3 實作「新增車輛」Dialog 表單（含欄位驗證）
- [x] 7.4 實作「編輯車輛」Dialog 表單（預填現有資料）
- [x] 7.5 實作「刪除車輛」確認 Dialog，確認後呼叫 DELETE /api/vehicles/:id
- [x] 7.6 操作成功後重新取得清單資料並顯示成功通知（shadcn toast 或 sonner）

## 8. 員工管理頁面

- [x] 8.1 建立 `src/pages/EmployeesPage.tsx`，呼叫 GET /api/employees 並渲染資料表格
- [x] 8.2 表格欄位：員工編號、姓名、部門、職稱、Email、狀態（Badge）、操作按鈕
- [x] 8.3 實作「新增員工」Dialog 表單（含 Email 格式驗證）
- [x] 8.4 實作「編輯員工」Dialog 表單
- [x] 8.5 實作「刪除員工」確認 Dialog
- [x] 8.6 操作成功後重新取得清單資料並顯示成功通知

## 9. 驗收確認

- [x] 9.1 驗證登入流程：admin 與 user 帳號皆可正確登入/登出
- [x] 9.2 驗證 role 權限控制：user 存取 /employees 被重導向至 /dashboard
- [x] 9.3 驗證儀表板數據卡片與圖表正確反映 mock 資料
- [x] 9.4 驗證車輛管理 CRUD 全流程正常運作
- [x] 9.5 驗證員工管理 CRUD 全流程正常運作（以 admin 身份）
- [x] 9.6 驗證頁面刷新後登入狀態維持
