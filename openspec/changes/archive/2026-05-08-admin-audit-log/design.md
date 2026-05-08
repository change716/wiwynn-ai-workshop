## Context

`apps/vehicle-management` 目前的 MSW mock 層對車輛與員工的 CRUD 操作、登入/登出均無留存紀錄。本功能在 mock 層建立獨立的稽核紀錄資料模組，不修改既有業務 handler 的邏輯，前端頁面為純讀取（唯讀查詢），不提供編輯或刪除稽核記錄的介面。

## Goals / Non-Goals

**Goals:**

- 提供 `GET /api/audit-logs` 端點（MSW），支援 `username`、`action`、`resourceType`、`from`、`to`（日期範圍）篩選
- 管理者可在 `/audit-log` 頁面查詢稽核記錄，以表格顯示；`UPDATE` 事件額外呈現 before/after 快照
- 導覽列「稽核紀錄」連結僅 admin 可見，路由受雙層保護

**Non-Goals:**

- 不攔截真實 CRUD 操作自動寫入稽核記錄（workshop in-memory 假資料即可）
- 不實作分頁、匯出 CSV
- 不記錄 IP 位址、User Agent
- 不提供稽核記錄的新增/修改/刪除介面

## Decisions

### 決策 1：AuditLog 資料型別設計

**選擇**：

```typescript
type ActionType = 'LOGIN' | 'LOGOUT' | 'LOGIN_FAILED' | 'CREATE' | 'UPDATE' | 'DELETE'
type ResourceType = 'vehicle' | 'employee' | 'session'

interface AuditLog {
  id: string
  timestamp: string          // ISO 8601
  username: string
  role: 'admin' | 'user'
  action: ActionType
  resourceType: ResourceType
  resourceId: string         // '-' 若無對應資源（如 session 事件）
  detail: string             // 人類可讀摘要
  snapshot?: {               // 僅 UPDATE 事件存在
    before: Record<string, unknown>
    after: Record<string, unknown>
  }
}
```

**理由**：`snapshot` 為選填欄位，避免 CREATE/DELETE/LOGIN 等事件攜帶冗餘空物件；`role` 欄位讓管理者在稽核時直接看到操作者身份，無需二次查詢。

**捨棄方案**：將 before/after 拍平為多欄位 → 欄位數不固定，型別難以收斂。

---

### 決策 2：日期篩選使用「範圍」（from/to），而非單一日期

**選擇**：`GET /api/audit-logs?from=2026-05-01&to=2026-05-08`（兩端皆為 YYYY-MM-DD，to 含當日 23:59:59）

**理由**：稽核查詢通常需要跨日範圍（例如「本週」），單一日期篩選不夠實用；前端以兩個 `<input type="date">` 實作。

**捨棄方案**：單一日期篩選 → 已在前一個 change 中評估，不符合實際稽核需求。

---

### 決策 3：UPDATE 的 before/after 呈現方式

**選擇**：表格列點擊後展開（`<tr>` expand），以兩欄對比（Before / After）顯示異動欄位的 JSON 值。非 UPDATE 事件的列不可展開。

**理由**：避免表格橫向過寬；展開式 UX 讓管理者按需查看細節，不干擾整體瀏覽。

**捨棄方案**：Tooltip 顯示 → hover 不易閱讀長文本；另開 Modal → 需額外安裝 Dialog 元件。

---

### API 端點規格

```
GET /api/audit-logs
  Query params:
    username      (string, optional) — 模糊比對
    action        (string, optional) — LOGIN | LOGOUT | LOGIN_FAILED | CREATE | UPDATE | DELETE
    resourceType  (string, optional) — vehicle | employee | session
    from          (string, optional) — YYYY-MM-DD，起始日期（含）
    to            (string, optional) — YYYY-MM-DD，結束日期（含，截至 23:59:59）

  Response 200:
    AuditLog[]   （已依 timestamp 降冪排序）
```

## Risks / Trade-offs

- **假資料為靜態，不反映實際操作** → workshop 場景可接受；假資料需涵蓋 LOGIN_FAILED、UPDATE（含 snapshot）等多樣情境以利展示
- **展開列 UX 需自行實作 toggle state** → 使用 `useState<string | null>` 追蹤當前展開的 log id，實作簡單
- **shadcn Select 可能未安裝** → tasks 步驟中確認後按需安裝
