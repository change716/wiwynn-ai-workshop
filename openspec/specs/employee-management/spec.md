## Purpose

定義員工管理頁面的功能，僅限管理者存取，包含員工清單檢視、新增、編輯與刪除操作。

## Requirements

### Requirement: 僅管理者可存取員工管理頁
系統 SHALL 限制 /employees 路由只對 role=admin 的使用者開放，role=user 者自動重導向 /dashboard。

#### Scenario: 管理者存取員工管理頁
- **WHEN** role=admin 的使用者進入 /employees
- **THEN** 系統顯示員工清單頁面

#### Scenario: 一般使用者被擋下
- **WHEN** role=user 的使用者嘗試進入 /employees
- **THEN** 系統重導向至 /dashboard

---

### Requirement: 管理者可檢視員工清單
系統 SHALL 在 /employees 頁面以表格顯示所有員工，每列呈現：員工編號、姓名、部門、職稱、Email、狀態（在職/離職）。

#### Scenario: 載入員工清單
- **WHEN** 管理者進入 /employees
- **THEN** 頁面顯示所有員工的表格及各欄位資料

---

### Requirement: 管理者可新增員工
系統 SHALL 提供「新增員工」按鈕，點擊後開啟 Dialog 表單。

必填欄位：姓名、部門、職稱、Email。

#### Scenario: 成功新增員工
- **WHEN** 管理者填寫完整欄位並點擊「儲存」
- **THEN** Dialog 關閉，新員工出現在清單中

#### Scenario: Email 格式錯誤
- **WHEN** 管理者輸入格式不正確的 Email
- **THEN** 系統顯示「請輸入有效的 Email 格式」錯誤訊息

---

### Requirement: 管理者可編輯員工
系統 SHALL 在每列提供「編輯」按鈕，點擊後開啟預填資料的 Dialog。

#### Scenario: 成功編輯員工
- **WHEN** 管理者修改欄位並點擊「儲存」
- **THEN** Dialog 關閉，清單中該員工資料更新

---

### Requirement: 管理者可刪除員工
系統 SHALL 在每列提供「刪除」按鈕，點擊後顯示確認對話框。

#### Scenario: 確認刪除員工
- **WHEN** 管理者確認刪除操作
- **THEN** 該員工從清單中移除
