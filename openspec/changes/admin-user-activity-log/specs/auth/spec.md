## MODIFIED Requirements

### Requirement: 未登入使用者無法存取受保護頁面
系統 SHALL 在未攜帶有效 token 時，將所有 /dashboard、/vehicles、/employees、/activity-logs 的請求重導向至 /login。

#### Scenario: 直接存取受保護路由
- **WHEN** 未登入使用者直接輸入 /dashboard 網址
- **THEN** 系統自動重導向至 /login

#### Scenario: 未登入使用者嘗試存取活動紀錄頁面
- **WHEN** 未登入使用者直接輸入 /activity-logs 網址
- **THEN** 系統自動重導向至 /login

---

### Requirement: 僅管理者可存取員工管理頁
系統 SHALL 在 role=user 時，若嘗試存取 /employees 或 /activity-logs，自動重導向至 /dashboard。

#### Scenario: 一般使用者嘗試存取員工管理
- **WHEN** role=user 的使用者導航至 /employees
- **THEN** 系統重導向至 /dashboard

#### Scenario: 一般使用者嘗試存取活動紀錄頁面
- **WHEN** role=user 的使用者導航至 /activity-logs
- **THEN** 系統重導向至 /dashboard
