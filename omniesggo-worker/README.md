# omniesggo-worker（本機原型）

安全子集：mock 模式、無真金鑰、未部署。`npm run typecheck && npm run test:all`；本地 `npx wrangler dev` 後 `./tests/smoke_test.sh http://127.0.0.1:8787`。差異與待裁決見 `docs/差異與待裁決-2026-12-18.md`。

## 商情偵測（2026-12-18 更新）
- `GET /api/intel/hot?category=NEWS|REGULATION&limit=20`：自動抓公開 RSS（JD Supra ESG、ccs.tw、Google News ESG/法規搜尋），評分+熱門排序；Cron 每 6 小時抓取，HIGH 派 CORE。`INTEL_MODE=mock` 為明標示範，`INTEL_RSS_URLS` 可覆寫來源。
- `GET /api/intel/company?q=公司名稱或官方網址`：公司資料（官網 title/description/活動連結）＋過往事件＋重要活動（公開新聞 RSS，附來源連結）。查不到欄位為 null，不捏造。
- 前端 `public/intel_radar.html`：開啟自動載入熱門新聞/法規、公司查詢框。

## P0 深化（2026-12-18）
- 5T 正典真善美信通：`GET /api/5t/canon`、`POST /api/5t/check`；GRI：`POST /api/report/gri`（28萬字配額藍圖）。
- Supabase SSOT mock hash chain：`POST /api/ssot/verify`；RLS migration 僅 DRAFT，未套 production。
- Audit Capsule：`POST /api/audit/capsule`（遞迴遮蔽密鑰欄位）+ `/verify`；Merkle inclusion proof O(log n)。
- 同步對帳 dry-run：`POST /api/sync/merge`（衝突不覆寫）；Entropy 分項計分，>30 派 ENTROPY。
