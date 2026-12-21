# Omniesggo 萬能永續系統 — 狀態（STATUS）

更新：2026-12-21 23:03（Asia/Taipei）實查。本檔為活狀態文件；同目錄
2026-12-18 日期檔為當時快照，不回寫。證據分三級標示：實查（工具當場
回讀）、紀錄（先前部署／裁決紀錄）、未確認（查不到，不宣稱）。

## 倉庫與 CI（實查，已認證 GitHub 路線）

### DingJun1028/Omniesggo
- open PR：0。
- main：`7f2fb7a`「docs: 對齊磁碟 Free 數字至 2026-12-21 最終驗證
  89.22GB (#427)」。
- main 本體 check-runs（掛在 `7f2fb7a`）：29 個＝21 success／7 skipped／
  1 failure。分 event 看 workflow runs：push 觸發 8 個全 success
  （5T Auto Verify、5T OmniCore Hyper-Awakened CI/CD Gatekeeper、
  Build & publish AI Station image、TS Matrix 雙向驗證閘 (esggo)、
  learning-center-ci、skill-sync、test、🌌 ESG GO Sacred Pipeline
  (CI/CD)）；workflow_run 的 OA-TWINS Auto-Repair success；
  schedule 的 OmniTag Weekly Audit success。
- 唯一 failure：schedule 觸發的 Security Audit／「Env File Leak Check」
  （2026-12-21 16:40 Asia/Taipei 完成）。`7f2fb7a` 本身只改
  `docs/DISK-CLEANUP-PROGRESS-2026-12-13.md` 一檔，紅燈非該 commit
  內容引入；排程稽核的實際根因本輪未查（未讀可能含敏感內容的 log），
  標未確認，待另開稽核門處置。
- 對照：#427 PR head checks 為 20 success／5 skipped／0 failure。
  PR head 全綠不等同 main 本體全綠，兩者分開記錄。

### DingJun1028/OmniSystem（萬能永續原型倉，本檔所在倉）
- open PR：1 — #2「Changes from Bind AI」，2026-10-28 後未更新的舊
  Bind AI 殘留，處置待 DingJun 裁決，本輪未動。
- main：`cebcecc`「ci: run smoke test via bash」（2026-12-19）。
  #18 `8b37dfd` 之後有 3 個直推 commit：`70145bb` sync live 版、
  `cf014dd` Cloudflare workflow、`cebcecc` smoke via bash。
- main 本體 check-runs（掛在 `cebcecc`）：2 個全 success
  （`check`、`deploy`）；push workflow `omniesggo-ci` success。

## 線上原型（實查 2026-12-21 23:03 Asia/Taipei）

- `GET /health` 200：v1.0.0、mode=mock、matrix=24、records=0。
- `GET /api/peak/board` 200：mode=live，四欄 ROOT／CORE／PEAK／ENTROPY
  計數皆 0。此計數為 Worker in-memory store 的 endpoint-local counts，
  不是 Blue 卡片數，也不是 Blue 欄位為空的證據。
- mock 原型，非 production；整體 mode=mock 與看板 mode=live 並存，
  不得宣稱已上正式環境。
- Cron 推卡維持 off（紀錄：2026-12-19 Blue live 部署時設定）。

## 正典口徑（紀錄，2026-12-18 裁決）

- Supabase 為 SSOT；Blue 取代 Aitable，惟須先盤點既有整合，
  Aitable 退役不直接刪除；NoCodeBackend 僅選配 adapter。
- 5T 兩種用字並列、待專家會議，不自行統一。
- P0-A 現有填寫為測試資料，非企業事實；30,000 字試產
  produced_words=0，未定稿、未發布。正式填答待 DingJun／企業。

## 未確認／待裁決

1. Omniesggo schedule Security Audit「Env File Leak Check」failure
   根因未確認（見上），需另行稽核；不得以 PR head 全綠掩蓋。
2. OmniSystem #2 舊 Bind AI PR 處置（關閉／rebase／保留）待裁決；
   關閉屬逐項核准。
3. P0-A 正式填答、5T 用字專家會議維持原門。
