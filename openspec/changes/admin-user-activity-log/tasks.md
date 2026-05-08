## 1. Mock 資料層

- [ ] 1.1 建立 `apps/vehicle-management/src/mocks/data/activityLogs.ts`，定義 `ActivityLog` 型別與至少 15 筆涵蓋不同 username、action、resource、timestamp 的假資料
- [ ] 1.2 建立 `apps/vehicle-management/src/mocks/handlers/activityLogs.ts`，實作 `GET /api/activity-logs` handler，支援 `username`（模糊比對）、`action`、`date` query string 篩選
- [ ] 1.3 在 `apps/vehicle-management/src/mocks/browser.ts` 匯入並註冊新 handler

## 2. 路由與權限

- [ ] 2.1 在 `apps/vehicle-management/src/App.tsx` 新增 `/activity-logs` 路由，套用 `ProtectedRoute` + `AdminRoute` 雙層保護

## 3. 頁面元件

- [ ] 3.1 確認 shadcn `Select` 元件已安裝（`src/components/ui/select.tsx`），若無則執行 `npx shadcn@latest add select`
- [ ] 3.2 建立 `apps/vehicle-management/src/pages/UserActivityLog.tsx`，包含頁面標題、三個篩選控制項（使用者名稱 Input、動作類型 Select、日期 date input）
- [ ] 3.3 在 `UserActivityLog.tsx` 實作 `GET /api/activity-logs` 的 fetch 邏輯，將篩選條件作為 query string 傳遞，並在篩選值變更時重新 fetch
- [ ] 3.4 在 `UserActivityLog.tsx` 以 shadcn `Table` 渲染活動紀錄，欄位順序：使用者名稱、動作、資源、資源 ID、說明、時間（`YYYY/MM/DD HH:mm` 本地時區格式）

## 4. 導覽列

- [ ] 4.1 在導覽列元件中加入「使用者紀錄」連結，條件渲染：`user?.role === 'admin'` 時才顯示，點擊導向 `/activity-logs`

## 5. 驗收確認

- [ ] 5.1 以 admin 登入，確認導覽列顯示「使用者紀錄」連結，點擊後顯示活動紀錄表格且資料正確
- [ ] 5.2 測試三種篩選條件（使用者名稱、動作類型、日期）各自與組合篩選結果正確
- [ ] 5.3 以 role=user 帳號登入，確認導覽列無「使用者紀錄」連結，直接輸入 `/activity-logs` 網址被重導向至 `/dashboard`
- [ ] 5.4 登出後直接輸入 `/activity-logs`，確認被重導向至 `/login`
