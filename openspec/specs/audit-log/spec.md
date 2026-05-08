## Purpose

定義管理者稽核紀錄頁面的功能，包含稽核事件的顯示、篩選與存取控制。

## Requirements

### Requirement: 管理者可存取稽核紀錄頁面
系統 SHALL 在 `/audit-log` 路由提供稽核紀錄頁面，僅 admin 角色可存取；非 admin 重導向至 `/dashboard`，未登入重導向至 `/login`。

#### Scenario: admin 存取稽核紀錄頁面
- **WHEN** 已登入的 admin 使用者導覽至 `/audit-log`
- **THEN** 系統顯示稽核紀錄頁面，內含篩選列與稽核紀錄表格

#### Scenario: 一般使用者嘗試存取稽核紀錄頁面
- **WHEN** 已登入的 role=user 使用者導覽至 `/audit-log`
- **THEN** 系統自動重導向至 `/dashboard`

#### Scenario: 未登入使用者嘗試存取稽核紀錄頁面
- **WHEN** 未登入使用者導覽至 `/audit-log`
- **THEN** 系統自動重導向至 `/login`

---

### Requirement: 稽核紀錄以表格形式顯示，依時間降冪排序
系統 SHALL 在稽核紀錄頁面以表格呈現所有記錄，欄位包含：時間、操作者、角色、動作、資源類型、資源 ID、說明，並依 timestamp 由新至舊排序。

#### Scenario: 頁面載入後顯示稽核紀錄列表
- **WHEN** admin 載入 `/audit-log` 頁面
- **THEN** 系統顯示稽核紀錄表格，紀錄依時間降冪排列，最新事件在最上方

#### Scenario: 時間欄位以本地時間可讀格式顯示
- **WHEN** 表格渲染稽核紀錄
- **THEN** 時間欄位格式為 `YYYY/MM/DD HH:mm`（瀏覽器本地時區）

---

### Requirement: UPDATE 事件可展開查看異動快照（before/after）
系統 SHALL 對 action=UPDATE 的稽核紀錄列提供展開功能，展開後顯示 before 與 after 的欄位差異對比；其他 action 類型的列不可展開。

#### Scenario: 點擊 UPDATE 記錄展開 before/after
- **WHEN** admin 點擊 action=UPDATE 的稽核紀錄列
- **THEN** 該列展開，以兩欄對比（Before / After）顯示異動欄位的值

#### Scenario: 再次點擊收合展開列
- **WHEN** admin 再次點擊已展開的 UPDATE 記錄列
- **THEN** 展開內容收合，恢復為一般表格列

#### Scenario: 非 UPDATE 事件列不可展開
- **WHEN** admin 點擊 action=CREATE、DELETE、LOGIN 等非 UPDATE 的稽核記錄列
- **THEN** 列不展開，無任何互動反應

---

### Requirement: 管理者可依 username 篩選稽核紀錄
系統 SHALL 提供「操作者」文字輸入欄位，以模糊比對方式即時篩選表格紀錄。

#### Scenario: 輸入使用者名稱篩選
- **WHEN** admin 在「操作者」欄位輸入 "admin"
- **THEN** 表格僅顯示 username 包含 "admin" 的稽核紀錄

#### Scenario: 清空篩選欄位
- **WHEN** admin 清空「操作者」輸入欄位
- **THEN** 表格恢復顯示不受 username 限制的記錄

---

### Requirement: 管理者可依動作類型篩選稽核紀錄
系統 SHALL 提供「動作」下拉選單，選項含：全部、LOGIN、LOGOUT、LOGIN_FAILED、CREATE、UPDATE、DELETE。

#### Scenario: 選擇動作類型篩選
- **WHEN** admin 從下拉選單選擇「LOGIN_FAILED」
- **THEN** 表格僅顯示 action=LOGIN_FAILED 的稽核紀錄

---

### Requirement: 管理者可依資源類型篩選稽核紀錄
系統 SHALL 提供「資源類型」下拉選單，選項含：全部、vehicle、employee、session。

#### Scenario: 選擇資源類型篩選
- **WHEN** admin 從下拉選單選擇「vehicle」
- **THEN** 表格僅顯示 resourceType=vehicle 的稽核紀錄

---

### Requirement: 管理者可依日期範圍篩選稽核紀錄
系統 SHALL 提供「起始日期」與「結束日期」兩個日期輸入欄位，限制查詢結果在指定日期範圍內（含兩端日期當天）。

#### Scenario: 設定日期範圍篩選
- **WHEN** admin 設定起始日期為 2026-05-01、結束日期為 2026-05-07
- **THEN** 表格僅顯示 timestamp 在 2026-05-01 00:00:00 至 2026-05-07 23:59:59 之間的稽核紀錄

#### Scenario: 只設定起始日期
- **WHEN** admin 只設定起始日期為 2026-05-05，結束日期留空
- **THEN** 表格顯示 2026-05-05 00:00:00 之後的所有稽核紀錄

---

### Requirement: 導覽列顯示「稽核紀錄」連結（僅 admin 可見）
系統 SHALL 在導覽列加入「稽核紀錄」連結，僅當登入使用者的 role 為 admin 時顯示，點擊後導向 `/audit-log`。

#### Scenario: admin 看到稽核紀錄連結
- **WHEN** admin 登入後查看導覽列
- **THEN** 導覽列顯示「稽核紀錄」連結，點擊後導向 `/audit-log`

#### Scenario: 一般使用者看不到稽核紀錄連結
- **WHEN** role=user 的使用者登入後查看導覽列
- **THEN** 導覽列不顯示「稽核紀錄」連結
