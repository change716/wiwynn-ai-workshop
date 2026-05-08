## Purpose

定義使用 MSW（Mock Service Worker）攔截 API 請求的行為，包含認證、車輛與員工 CRUD 的模擬 API handler，以及開發模式下的啟動機制。

## Requirements

### Requirement: MSW 攔截認證 API
系統 SHALL 定義 `POST /api/auth/login` handler，驗證帳密並回傳 `{ token, role, username }`；帳密錯誤時回傳 401。

#### Scenario: 正確帳密
- **WHEN** 請求 POST /api/auth/login 傳入有效帳密
- **THEN** 回應 200，body 包含 token 字串與 role

#### Scenario: 錯誤帳密
- **WHEN** 請求傳入不存在的帳號或錯誤密碼
- **THEN** 回應 401，body 包含 message: "帳號或密碼錯誤"

---

### Requirement: MSW 攔截車輛 CRUD API
系統 SHALL 定義以下 handlers，操作 in-memory 車輛資料陣列：

- `GET /api/vehicles` → 回傳所有車輛陣列
- `POST /api/vehicles` → 新增車輛，回傳新建物件（含自動產生 id）
- `PUT /api/vehicles/:id` → 更新指定車輛，回傳更新後物件
- `DELETE /api/vehicles/:id` → 刪除指定車輛，回傳 204

#### Scenario: 取得車輛清單
- **WHEN** GET /api/vehicles
- **THEN** 回應 200，body 為車輛物件陣列

#### Scenario: 新增車輛
- **WHEN** POST /api/vehicles 傳入合法 payload
- **THEN** 回應 201，body 為含 id 的新車輛物件，且後續 GET 可取得該筆資料

#### Scenario: 刪除不存在的車輛
- **WHEN** DELETE /api/vehicles/:id 傳入不存在的 id
- **THEN** 回應 404

---

### Requirement: MSW 攔截員工 CRUD API
系統 SHALL 定義以下 handlers，操作 in-memory 員工資料陣列：

- `GET /api/employees` → 回傳所有員工陣列
- `POST /api/employees` → 新增員工，回傳新建物件
- `PUT /api/employees/:id` → 更新指定員工
- `DELETE /api/employees/:id` → 刪除指定員工，回傳 204

#### Scenario: 取得員工清單
- **WHEN** GET /api/employees
- **THEN** 回應 200，body 為員工物件陣列

#### Scenario: 新增員工
- **WHEN** POST /api/employees 傳入合法 payload
- **THEN** 回應 201，body 為含 id 的新員工物件

---

### Requirement: MSW 於開發模式啟動
系統 SHALL 在 `src/main.tsx` 中，於 development 環境自動啟動 MSW worker，production 則不啟動。

#### Scenario: 開發模式啟動
- **WHEN** 執行 `npm run dev`
- **THEN** 瀏覽器 console 顯示 "[MSW] Mocking enabled."，所有 API 請求被攔截
