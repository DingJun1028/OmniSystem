# Omniesggo 萬能永續系統 — 藍圖規格回溯（BLUEPRINT-RETROSPECTIVE）

> **規格回溯文件、正典優先。** 本檔濃縮原始藍圖要點並對照現行實作，
> 不是逐字複製原文，也不是新的規格來源；與正典／現行裁決衝突時，
> 一律以正典與 DingJun 裁決為準，本檔不得用來改回舊主張。
> 日期：2026-12-22（Asia/Taipei）。基底：OmniSystem `main` `a40fb0c`。
> 現況口徑：mock 原型、非 production；自動部署僅限 workers.dev 原型（見下），
> 其餘部署逐項核准。

## 五項衝突的正典裁決（先讀）

1. **資料層 SSOT（正典裁決，非現行連通狀態）**：Supabase 為 SSOT 目標；NoCodeBackend 僅選配 adapter，
   禁止改回單表 NoCodeBackend 為 SSOT。Blue 取代 Aitable（既有整合
   盤點後退場、不直接刪除）。
2. **5T 用字**：正典為真 Traceable／善 Transparent／美 Tangible／
   信 Trustworthy（不可篡改）／通 Trackable；與指南用字並列、
   待專家會議，不自行統一。
3. **報告書字數**：30,000 字試產先行，現況 `produced_words=0`、
   未定稿未發布；28 萬字僅配額藍圖，非已產出全文。
4. **部署狀態**：mock 原型、非 production。依 DingJun 2026-12-18
   「全面自動部署」裁決，push／合併至 `main` 後，CI `check`
   （typecheck＋test）通過且部署 secrets 已設定時，會自動部署
   workers.dev 原型，無獨立部署核准步（合併核准即觸發點）；
   secrets 未設定時 deploy job 本身仍會執行，guard step 警告後 skip 後續部署 steps（job 成功≠已部署）、不假裝成功，PR 只檢查
   不部署。此自動化僅限 workers.dev 原型；production 部署、
   production migration、對外寄送與 PR 合併仍逐項核准。
5. **密鑰**：只走安全路徑、由 DingJun 親手設定；本檔不含任何
   密鑰值，也不含設定密鑰的指令。

## 三核心（藍圖要點 → 現行實作）

| 核心 | 藍圖要點 | 現行對照 |
|---|---|---|
| 執行層 | Cloudflare Worker + TypeScript + TypeBox（AOT 驗證） | `src/index.ts` 路由入口、`src/schema.ts`、`src/typebox_matrix.ts`；不用 Zod |
| 看板層 | Blue.cc 四欄 ROOT／CORE／PEAK／ENTROPY 派工 | `src/bluecc.ts`、`src/bluecc_automation.ts`；mock/live 明標 |
| 資料層 | 紀錄、雜湊鏈與佐證留痕 | 正典目標：Supabase 為 SSOT、NoCodeBackend 僅選配 adapter（裁決，非現況）；現行路徑：`/api/core/records` 走 isolate-local in-memory store＋每次呼叫 `NoCodeBackend.upsert`（`live` 需 URL＋API key 且 URL 不含 `your-` placeholder 才寫 live storage 並回 `mode:"live"`；否則回 `mode:"mock"`、只寫 isolate-local memory）；`src/supabase_ssot.ts` 為介面＋mock、自述未連 production，Supabase 尚未連通 |

輔助機制：5T 正典（`src/five_t_canon.ts`）、canonical JSON
SHA-256 hash_lock＋freeze、Merkle 對帳（`src/merkle_canonical.ts`、
`src/sync_engine.ts`）、離線稽核膠囊（`src/audit_capsule.ts`）。

## 24 端點矩陣（OmniApiMatrix，`src/typebox_matrix.ts`）

| 代碼 | 方法 | 路徑 |
|---|---|---|
| API-SYNC-00 | GET | `/api/sync/matrix` |
| API-SYNC-01 | POST | `/api/sync/merge` |
| API-CORE-02 | GET | `/api/core/records` |
| API-CORE-03 | POST | `/api/core/records` |
| API-PEAK-04 | GET | `/api/peak/board` |
| API-PEAK-05 | POST | `/api/peak/push` |
| API-ENTROPY-06 | GET | `/api/entropy/run` |
| API-ENTROPY-07 | POST | `/api/entropy/tune` |
| API-OCR-08 | GET | `/api/ocr` |
| API-IOT-09 | POST | `/api/iot` |
| API-SKILL-10 | GET | `/api/skillbook` |
| API-REPORT-11 | POST | `/api/report/blueprint` |
| API-AUDIT-12 | GET | `/api/audit/capsule` |
| API-LINEAGE-13 | POST | `/api/lineage` |
| API-SHIELD-14 | GET | `/api/greenwashing/check` |
| API-FREEZE-15 | POST | `/api/multisig/freeze` |
| API-REDACT-16 | GET | `/api/redact` |
| API-FACTOR-17 | POST | `/api/factor/time-machine` |
| API-REG-18 | GET | `/api/reg/diff` |
| API-COLD-19 | POST | `/api/cold-start` |
| API-EXPORT-20 | GET | `/api/export/shufflekit` |
| API-SUPPLIER-21 | POST | `/api/supplier/nudge` |
| API-PULSE-22 | GET | `/api/quarterly/pulse` |
| API-INT-23 | POST | `/api/intel/scan` |

矩陣外另有健康檢查、OpenAPI、徽章、5T、GRI、試產、SSOT 驗證、
商情熱門／公司查詢等端點（見 `src/index.ts`、`src/openapi_matrix.ts`），
屬超集，不回寫矩陣口徑。

## 模組清單對照結論

稽核結論：藍圖幾乎全數實作、現行為超集。`omniesggo-worker/`
共 91 路徑；`src/` 39 檔＝藍圖 32 檔＋正典增補 7 檔；
`public/` 7 檔、`tests/` 8 檔、`docs/` 22 檔（本檔加入後 23）。

正典增補 7 檔（正典裁決／超集增補，非藍圖原列；2026-12-22 以
main 樹狀清單實查核對）：`supabase_ssot.ts`（Supabase SSOT）、
`five_t_canon.ts`（5T 正典）、`report_trial_30k.ts`（3 萬字試產）、
`gri_engine.ts`（GRI 引擎）、`exemplar_layout.ts`（楷模版型）、
`company_lookup.ts`（公司查詢）、`intel_sources.ts`（商情來源登記）。
（`typebox_matrix.ts`、`openapi_matrix.ts` 為藍圖原列 32 檔之內，
非增補。）

`src/` 39 檔全清單：`audit_capsule.ts`、`bluecc.ts`、
`bluecc_automation.ts`、`cold_start_wizard.ts`、`company_lookup.ts`、
`crypto.ts`、`entropy.ts`、`entropy_tuner.ts`、`esg_badge.ts`、
`exemplar_layout.ts`、`factor_time_machine.ts`、`field_redactor.ts`、
`five_t_canon.ts`、`graph_export.ts`、`greenwashing_shield.ts`、
`gri_engine.ts`、`index.ts`、`intel_cron.ts`、`intel_radar.ts`、
`intel_sources.ts`、`iot_gateway.ts`、`lineage_mermaid.ts`、
`merkle_canonical.ts`、`multisig_freeze.ts`、`nocodebackend.ts`、
`ocr.ts`、`openapi_matrix.ts`、`quarterly_pulse.ts`、
`reg_diff_watcher.ts`、`report_generator.ts`、`report_trial_30k.ts`、
`roi_deck_battle.ts`、`schema.ts`、`shufflekit_export.ts`、
`skillbook.ts`、`supabase_ssot.ts`、`supplier_nudge.ts`、
`sync_engine.ts`、`typebox_matrix.ts`。

## PWA／打包

- 三工作區：`public/index.html`（控制台＆OCR）、
  `public/intel_radar.html`（商情雷達）、
  `public/report_preview.html`（報告書預覽）；各檔獨立內嵌樣式，
  無共用 CSS 檔。
- PWA：`public/sw.js` 快取版 `omniesggo-saas-v2`（v2）、
  `public/manifest.json`、`public/icon.svg`、
  `public/offline_queue.js`（IndexedDB 離線佇列）。
- 打包查核：`scripts/verify_and_pack.sh` 已存在（本回溯未執行）。
- 色系：深海青 `#1E4E5F`、湖水青 `#2C7A7B`、琥珀金 `#B7791F` 為
  既有三色；蔚藍 `#3182CE` 本輪補入三工作區 `--azure` 變數，
  僅作資訊標籤邊框／焦點外框等裝飾用途（對比度不足 4.5:1，
  不作小字文字色，詳 PR 說明）。

## 相關文件

- 活狀態：`docs/STATUS.md`
- 差異與六項裁決：`docs/差異與待裁決-2026-12-18.md`
- 完成驗收：`docs/建置完成驗收-2026-12-18.md`
- 維運：`docs/OPERATIONS_RUNBOOK.md`
