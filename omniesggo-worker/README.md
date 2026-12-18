# Omniesggo 萬能永續系統（omniesggo-worker v1.0.0）

建置完成（原型全鏈路）：mock/live 明標、無真金鑰、未部署 production。
`npm run typecheck && npm run test:all`（89 assertions）；本地 `npx wrangler dev` 後
`./tests/smoke_test.sh http://127.0.0.1:8787`。

## 架構
- 三核心：Blue 看板（api.blue.app GraphQL，ROOT/CORE/PEAK/ENTROPY）＋ SSOT
  （裁決 2026-12-18：並行原型，不取代 Supabase 正典）＋ Cloudflare Worker。
- 5T 正典真善美信通＋4可1不可：canonical JSON SHA-256 hash_lock＋Object.freeze、
  Merkle root/inclusion proof、SSOT hash chain、Audit Capsule（遮蔽密鑰）。
- TypeBox AOT＋Value.Clean；24 組 OmniApiMatrix 全路由實作＋OpenAPI 3.1。

## 功能
- 商情偵測：`GET /api/intel/hot` 自動抓公開 RSS 熱門 ESG 新聞/法規（Cron 6h，HIGH 派 CORE）；
  `GET /api/intel/company?q=` 公司名稱/官網→公司資料、過往事件、重要活動（附來源，不捏造）。
- 報告書：GRI 8 揭露覆蓋/readiness/優先缺口；先 3 萬字試產骨架（report_trial_30k）再擴 28 萬藍圖，非已產出。
- 模組全實作：entropy 熵減＋門檻調校、OCR 文字萃取、IoT 讀值驗證、漂綠防護、
  多簽凍結、欄位遮蔽、排放係數時光機、法規差異、冷啟動檢查、ShuffleKit 匯出、
  供應商催辦提案（不寄送）、季度脈搏、ROI 情境、血緣 Mermaid/圖匯出、Skillbook。
- 前端 RWD 液態玻璃三工作區（控制台&OCR／商情雷達／報告書預覽列印）＋PWA
  （sw.js 離線快取、manifest+icon、IndexedDB 斷網佇列自動 flush）。

## 邊界（逐項核准門）
部署、production migration、真金鑰注入、對外寄送、PR 合併皆逐項核准；
CI：push main 檢查綠後自動 deploy（裁決 2026-12-18，需 repo secrets，缺則 skip 警告）。差異與待裁決見 `docs/差異與待裁決-2026-12-18.md`，
完成驗收見 `docs/建置完成驗收-2026-12-18.md`，維運見 `docs/OPERATIONS_RUNBOOK.md`。
