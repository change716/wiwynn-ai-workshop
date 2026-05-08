## Context

`apps/vehicle-management` 目前具備登入/登出、車輛管理（admin + user）、員工管理（admin-only）等功能，皆以 MSW in-memory handler 模擬後端。活動紀錄功能在架構上屬於「唯讀查詢頁面 + 新增假資料模組」，不需改動既有業務邏輯，僅需在 mock 層補充資料與 handler，並在前端新增頁面與路由。

## Goals / Non-Goals

**Goals:**

- 在 `/activity-logs` 路由提供管理者專屬的使用者活動紀錄查詢頁面
- 支援依使用者名稱、動作類型（登入、登出、新增、修改、刪除）、日期篩選
- 以 MSW handler 提供 `GET /api/activity-logs`，支援 query string 篩選
- 導覽列顯示「使用者紀錄」入口，僅 admin 可見

**Non-Goals:**

- 不實作真實後端或持久化儲存（workshop 情境下 in-memory 即可）
- 不追蹤頁面瀏覽事件，僅記錄明確的業務動作（登入、登出、CRUD）
- 不實作分頁（假資料量少，一次全部回傳即可）
- 不實作即時更新（重整後資料重置為初始假資料）

## Decisions

### 決策 1：活動紀錄存放位置

**選擇**：新增 `src/mocks/data/activityLogs.ts` 存放 in-memory array，與 `vehicles.ts` / `employees.ts` 同層。

**理由**：與現有 mock 資料慣例一致；假資料在 workshop 範疇內已足夠。

**捨棄方案**：將紀錄寫入 localStorage — 過於複雜，且與其他 mock 資料「重整後重置」的行為不一致。

---

### 決策 2：篩選邏輯放在 MSW handler

**選擇**：`GET /api/activity-logs?username=&action=&date=` 在 handler 內對 in-memory array 做 filter，回傳已篩選結果。

**理由**：符合 REST 慣例；前端只需簡單 fetch，不需在元件內做陣列篩選，關注點分離較清晰。

**捨棄方案**：前端取回全部資料後在元件內 filter — 邏輯散落在 UI 層，難以替換成真實 API。

---

### API 端點規格

```
GET /api/activity-logs
  Query params:
    username  (string, optional) — 精確或模糊比對使用者名稱
    action    (string, optional) — 動作類型：login | logout | create | update | delete
    date      (string, optional) — ISO 日期字串（YYYY-MM-DD），比對 timestamp 的日期部分
  
  Response 200:
    [
      {
        id: string,
        username: string,
        action: "login" | "logout" | "create" | "update" | "delete",
        resource: string,      // e.g. "vehicle", "employee", "session"
        resourceId: string,    // 操作對象的 ID，或 "-" 若無
        timestamp: string,     // ISO 8601，e.g. "2026-05-07T09:30:00.000Z"
        detail: string         // 人類可讀描述，e.g. "登入成功"
      },
      ...
    ]
```

---

### 決策 3：篩選 UI 元件選擇

**選擇**：使用既有 shadcn/ui `Input`（使用者名稱文字搜尋）+ `Select`（動作類型下拉）+ shadcn `Table`（結果顯示）。

**理由**：無需安裝額外套件；日期範圍使用 HTML `<input type="date">` 原生元素即可，避免引入 date-picker 依賴。

**捨棄方案**：Recharts 圖表顯示趨勢 — 超出「紀錄查詢」需求範疇，列為 Non-Goal。

## Risks / Trade-offs

- **重整後資料重置** → workshop 場景下可接受，無需緩解
- **假資料為靜態初始值，不反映實際操作** → 假資料已預先設計足夠多樣的情境，讓頁面功能易於展示；實際 CRUD 不自動寫入（需額外整合，列為 Non-Goal）
- **`Select` 元件若尚未安裝** → task 中需先確認/安裝 shadcn Select，已列入實作步驟
