## ADDED Requirements

### Requirement: 管理者可查看所有使用者活動紀錄
系統 SHALL 在 `/activity-logs` 路由提供使用者活動紀錄頁面，僅 admin 角色可存取，非 admin 使用者將被重導向至 `/dashboard`。

#### Scenario: admin 存取活動紀錄頁面
- **WHEN** 已登入的 admin 使用者導覽至 `/activity-logs`
- **THEN** 系統顯示使用者活動紀錄頁面，內含活動記錄表格

#### Scenario: 非 admin 嘗試存取活動紀錄頁面
- **WHEN** 已登入的一般使用者（role=user）導覽至 `/activity-logs`
- **THEN** 系統自動重導向至 `/dashboard`

#### Scenario: 未登入使用者嘗試存取活動紀錄頁面
- **WHEN** 未登入使用者導覽至 `/activity-logs`
- **THEN** 系統自動重導向至 `/login`

---

### Requirement: 活動紀錄以表格形式顯示
系統 SHALL 在活動紀錄頁面以表格呈現所有紀錄，每筆紀錄包含：使用者名稱、動作類型、操作資源、時間戳記、詳細說明。

#### Scenario: 頁面載入後顯示活動紀錄列表
- **WHEN** admin 載入 `/activity-logs` 頁面
- **THEN** 系統顯示包含「使用者名稱」、「動作」、「資源」、「時間」、「說明」欄位的表格，並列出所有預設活動紀錄

#### Scenario: 活動紀錄時間以可讀格式顯示
- **WHEN** 表格顯示活動紀錄
- **THEN** 時間欄位格式為 `YYYY/MM/DD HH:mm`（本地時區）

---

### Requirement: 管理者可依使用者名稱篩選活動紀錄
系統 SHALL 提供「使用者名稱」文字輸入欄位，輸入後即時篩選表格，以模糊比對方式過濾紀錄。

#### Scenario: 輸入使用者名稱篩選
- **WHEN** admin 在「使用者名稱」欄位輸入 "admin"
- **THEN** 表格僅顯示 username 包含 "admin" 的活動紀錄

#### Scenario: 清空篩選欄位
- **WHEN** admin 清空「使用者名稱」輸入欄位
- **THEN** 表格恢復顯示所有活動紀錄

---

### Requirement: 管理者可依動作類型篩選活動紀錄
系統 SHALL 提供「動作類型」下拉選單，選項包含：全部、登入（login）、登出（logout）、新增（create）、修改（update）、刪除（delete）。

#### Scenario: 選擇動作類型篩選
- **WHEN** admin 從下拉選單選擇「登入」
- **THEN** 表格僅顯示 action="login" 的活動紀錄

#### Scenario: 選擇「全部」動作類型
- **WHEN** admin 從下拉選單選擇「全部」
- **THEN** 表格顯示所有動作類型的活動紀錄

---

### Requirement: 管理者可依日期篩選活動紀錄
系統 SHALL 提供「日期」輸入欄位，選擇日期後篩選出當天的活動紀錄。

#### Scenario: 選擇特定日期篩選
- **WHEN** admin 在日期欄位輸入 "2026-05-07"
- **THEN** 表格僅顯示 timestamp 日期部分為 2026-05-07 的活動紀錄

#### Scenario: 清空日期篩選
- **WHEN** admin 清空日期輸入欄位
- **THEN** 表格恢復顯示不受日期限制的紀錄（僅依其餘已設定的篩選條件過濾）

---

### Requirement: 導覽列顯示「使用者紀錄」入口（僅 admin 可見）
系統 SHALL 在導覽列加入「使用者紀錄」連結，僅當登入使用者的 role 為 admin 時顯示。

#### Scenario: admin 看到導覽列的「使用者紀錄」連結
- **WHEN** admin 登入後查看導覽列
- **THEN** 導覽列顯示「使用者紀錄」連結，點擊後導向 `/activity-logs`

#### Scenario: 一般使用者看不到「使用者紀錄」連結
- **WHEN** role=user 的使用者登入後查看導覽列
- **THEN** 導覽列不顯示「使用者紀錄」連結
