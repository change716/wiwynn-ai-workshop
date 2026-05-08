## 1. Mock 資料層

- [x] 1.1 建立 `apps/vehicle-management/src/mocks/data/auditLogs.ts`，定義 `AuditLog` 型別（含 `ActionType`、`ResourceType`、`snapshot` 選填欄位），並準備至少 20 筆假資料，涵蓋 LOGIN、LOGOUT、LOGIN_FAILED、CREATE、UPDATE（含 snapshot）、DELETE 等多種 action 與 vehicle/employee/session 資源類型
- [x] 1.2 建立 `apps/vehicle-management/src/mocks/handlers/auditLogs.ts`，實作 `GET /api/audit-logs` handler，支援 `username`（模糊比對）、`action`、`resourceType`、`from`、`to`（日期範圍）query string 篩選，回傳結果依 timestamp 降冪排序
- [x] 1.3 在 `apps/vehicle-management/src/mocks/browser.ts` 匯入並註冊 auditLogs handler

## 2. 路由與權限

- [x] 2.1 在 `apps/vehicle-management/src/App.tsx` 新增 `/audit-log` 路由，套用 `ProtectedRoute` + `AdminRoute` 雙層保護，lazy import `AuditLog` 頁面元件

## 3. 頁面元件

- [x] 3.1 確認 shadcn `Select` 元件已安裝（`src/components/ui/select.tsx`），若無則執行 `npx shadcn@latest add select`
- [x] 3.2 建立 `apps/vehicle-management/src/pages/AuditLog.tsx`，包含頁面標題「稽核紀錄」、篩選列（操作者 Input、動作 Select、資源類型 Select、起始日期 date input、結束日期 date input）
- [x] 3.3 在 `AuditLog.tsx` 實作篩選狀態（`useState`）與 fetch 邏輯：篩選值任一變更時重新呼叫 `GET /api/audit-logs`（帶入 query string），結果存入 state
- [x] 3.4 在 `AuditLog.tsx` 以 shadcn `Table` 渲染稽核紀錄，欄位：時間（`YYYY/MM/DD HH:mm` 本地時區）、操作者、角色、動作、資源類型、資源 ID、說明
- [x] 3.5 在 `AuditLog.tsx` 實作 UPDATE 事件展開/收合邏輯：`useState<string | null>` 追蹤展開的 log id；點擊 action=UPDATE 的列時 toggle；展開列插入 before/after 兩欄對比子列

## 4. 導覽列

- [x] 4.1 在導覽列元件中加入「稽核紀錄」連結，條件 `user?.role === 'admin'` 才顯示，點擊導向 `/audit-log`，使用 Lucide `ClipboardList` 圖示

## 5. 驗收確認

- [x] 5.1 以 admin 登入，確認導覽列顯示「稽核紀錄」，點擊後頁面載入且表格有資料，時間欄位格式正確，記錄依時間降冪排列
- [x] 5.2 測試各篩選條件（username 模糊比對、action 下拉、resourceType 下拉、from/to 日期範圍）單獨與組合後結果正確
- [x] 5.3 點擊 action=UPDATE 的列，確認展開 before/after 對比；再次點擊確認收合；點擊非 UPDATE 列確認無反應
- [x] 5.4 以 role=user 帳號登入，確認導覽列無「稽核紀錄」連結，直接輸入 `/audit-log` 被重導向至 `/dashboard`
- [x] 5.5 登出後直接輸入 `/audit-log`，確認被重導向至 `/login`
