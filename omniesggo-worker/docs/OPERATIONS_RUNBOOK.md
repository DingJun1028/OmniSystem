# Omniesggo 維運與災難復原手冊（原型）
## 日常巡檢（每週）
1. entropy_score>30 優先補佐證（MISSING_EVIDENCE）；看 /api/badge.svg 與 Blue.cc ENTROPY 欄。
2. CORE/PEAK 的 HIGH 商情皆已指派。
3. 每月底 POST /api/audit/capsule 匯出快照異地封存（原型端點未實作，見差異清單）。
## 金鑰輪換（每季/人員異動，逐項核准）
`npx wrangler secret put NOCODEBACKEND_API_KEY` / `BLUECC_TOKEN_ID` / `BLUECC_TOKEN_SECRET`，後跑 ./tests/smoke_test.sh <正式網址>。金鑰不入聊天/repo。
## DR
- Blue.cc webhook 失聯：NoCodeBackend 單表為 SSOT，恢復後重推未同步卡。
- 資料疑似改動：POST /api/entropy/run 攔 HASH_MISMATCH，比對 Audit Capsule merkle_root。
- 前端斷網：PWA 快取 + IndexedDB 佇列，恢復後同步。
