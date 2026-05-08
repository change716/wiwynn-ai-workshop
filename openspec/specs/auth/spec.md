## Purpose

定義系統的認證與授權行為，包含登入、登出、路由保護與角色權限控管。

## Requirements

### Requirement: 使用者可透過帳號密碼登入
系統 SHALL 提供登入表單，接受 username 與 password，驗證成功後回傳 token 與角色（admin/user），並將其儲存至 localStorage。

#### Scenario: 管理者登入成功
- **WHEN** 使用者輸入 username=admin、password=admin123 並送出表單
- **THEN** 系統回傳 role=admin 的 token，並導向 /dashboard

#### Scenario: 一般使用者登入成功
- **WHEN** 使用者輸入 username=user、password=user123 並送出表單
- **THEN** 系統回傳 role=user 的 token，並導向 /dashboard

#### Scenario: 帳號密碼錯誤
- **WHEN** 使用者輸入錯誤的帳號或密碼
- **THEN** 系統顯示錯誤訊息「帳號或密碼錯誤」，不跳轉頁面

---

### Requirement: 未登入使用者無法存取受保護頁面
系統 SHALL 在未攜帶有效 token 時，將所有 `/dashboard`、`/vehicles`、`/employees`、`/audit-log` 的請求重導向至 `/login`。

#### Scenario: 直接存取受保護路由
- **WHEN** 未登入使用者直接輸入 /dashboard 網址
- **THEN** 系統自動重導向至 /login

#### Scenario: 未登入使用者嘗試存取稽核紀錄頁面
- **WHEN** 未登入使用者直接輸入 /audit-log 網址
- **THEN** 系統自動重導向至 /login

---

### Requirement: 登入狀態於頁面刷新後持久存在
系統 SHALL 於頁面載入時讀取 localStorage 中的 token，若有效則維持登入狀態。

#### Scenario: 刷新後維持登入
- **WHEN** 已登入使用者刷新瀏覽器
- **THEN** 使用者維持登入狀態，停留在當前頁面

---

### Requirement: 使用者可登出
系統 SHALL 提供登出功能，清除 localStorage token 並導向 /login。

#### Scenario: 點擊登出
- **WHEN** 使用者點擊導覽列的「登出」按鈕
- **THEN** 系統清除 token，並跳轉至 /login

---

### Requirement: 僅管理者可存取員工管理頁與稽核紀錄頁
系統 SHALL 在 role=user 時，若嘗試存取 `/employees` 或 `/audit-log`，自動重導向至 `/dashboard`。

#### Scenario: 一般使用者嘗試存取員工管理
- **WHEN** role=user 的使用者導航至 /employees
- **THEN** 系統重導向至 /dashboard

#### Scenario: 一般使用者嘗試存取稽核紀錄頁面
- **WHEN** role=user 的使用者導航至 /audit-log
- **THEN** 系統重導向至 /dashboard
