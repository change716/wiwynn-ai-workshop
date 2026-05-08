---
name: Commit From Changes
description: 將現有 git 變更依功能邏輯分群，產出 `<type>(<scope>): <繁體中文>` 的 conventional commit 計畫，確認後逐批執行 git add + git commit。
---

# Commit From Changes — 依功能邏輯分群提交

將所有 staged / unstaged 變更分析後，依功能邏輯拆成多個獨立的 commit，每批確認後執行 `git add` + `git commit`。

---

## 流程

### 1. 確認有無變更

```bash
git status --short
```

若輸出為空，告知使用者「目前沒有需要提交的變更」後結束。

若有 merge conflict 或 rebase 進行中，請使用者先處理，不繼續後續流程。

若偵測到疑似敏感檔案（`.env`、`*credentials*`、`*secret*`），主動提醒使用者確認是否該加入 `.gitignore`，不自動提交。

---

### 2. 讀取所有變更內容

```bash
git diff
git diff --cached
git ls-files --others --exclude-standard
```

---

### 3. 依功能邏輯分群

根據以下優先順序將變更檔案拆成多個 **commit 群組**，每組代表一個獨立邏輯單元：

| 優先級 | 類型 | 範例 |
|--------|------|------|
| 1 | 設定 / 腳手架 | `package.json`, `vite.config.*`, `.gitignore`, `tsconfig.json` |
| 2 | 資料層 / 常數 | `src/data/*`, `src/constants/*`, `src/config/*`, `src/mocks/data/*` |
| 3 | 元件（按元件名稱分組） | `src/components/Foo.tsx` + 對應樣式 + 對應測試 |
| 4 | 頁面 / 路由 | `src/pages/*`, `src/routes/*`, `src/App.*` |
| 5 | API / Handler | `src/mocks/handlers/*`, `src/api/*`, `src/services/*` |
| 6 | 全域樣式 | `src/index.css`, `src/styles/*`, `src/theme/*` |
| 7 | 工具 / Hooks / 型別 | `src/utils/*`, `src/hooks/*`, `src/types/*` |
| 8 | Spec / 文件 | `openspec/*`, `docs/*`, `*.md` |
| 9 | 雜項 | 其他未分類檔案 |

**分群規則：**

- 同一元件的主檔 + 測試 + 樣式 → 同一組
- 若某組只有 1 個檔案且改動 < 5 行 → 合併到最相關的鄰近組
- 變更量極大（> 50 個檔案）時，先展示摘要讓使用者確認再繼續

---

### 4. 產出 Commit 計畫

在執行任何 git 操作前，先展示計畫讓使用者確認：

```
Commit 計畫（共 N 個 commit）

1. feat(audit-log): 新增稽核紀錄 Mock 資料與 Handler
   → src/mocks/data/auditLogs.ts, src/mocks/handlers/auditLogs.ts

2. feat(audit-log): 新增稽核紀錄頁面元件
   → src/pages/AuditLog.tsx

3. feat(app): 新增稽核紀錄路由與導覽項目
   → src/App.tsx, src/components/Layout.tsx

4. chore(mock): 註冊 auditLog MSW handler
   → src/mocks/browser.ts

5. docs(spec): 更新 auth spec 涵蓋 audit-log 路由
   → openspec/specs/auth/spec.md

確認執行？(Y/n)
```

---

### 5. 逐批執行 Commit

使用者確認後，依序對每一組執行：

```bash
git add <file1> <file2> ...
git commit -m "<type>(<scope>): <subject>"
```

#### Commit Message 格式

```
<type>(<scope>): <subject>
```

**type 對照表：**

| type | 使用時機 |
|------|---------|
| `feat` | 新增功能、元件、頁面、API |
| `fix` | 修復 bug |
| `style` | 純樣式調整（不影響邏輯） |
| `refactor` | 重構（不改變行為） |
| `chore` | 設定檔、腳手架、雜務 |
| `docs` | 文件、spec 更新 |
| `test` | 測試相關 |

**scope 規則：**

- 元件用元件名稱小寫，例如 `audit-log`, `navbar`, `vehicle`
- 頁面 / 路由：`app`
- Mock 層：`mock`
- Spec / 文件：`spec`
- 全域設定：`config`
- 若跨多個 scope，取最主要的一個

**subject 規則：**

- **繁體中文**，以動詞開頭：新增、調整、修正、移除、重構、更新
- 不超過 50 字，不以句號結尾
- 描述「做什麼」，不描述「改了哪個檔案」

---

### 6. 確認結果

所有 commit 完成後：

```bash
git log --oneline -10
```

展示結果給使用者確認所有 commit 已正確建立。

---

## 邊界情況

- **使用者已有部分 staged 變更**：視為一個獨立群組或合併到最相關的群組，不覆蓋
- **untracked 新檔案**：納入分析，依功能歸入對應群組
- **使用者中途取消**：停止後續批次，已完成的 commit 保留不回滾
- **commit hook 失敗**：不使用 `--no-verify`，告知使用者錯誤訊息並等待處理
