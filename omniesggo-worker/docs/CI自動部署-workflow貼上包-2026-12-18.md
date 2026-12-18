# CI 自動部署 workflow 貼上包（2026-12-18 六項裁決④）

GitHub App 無 workflow 寫入權限（push 回 403），此檔由 DingJun 網頁貼上：
repo 根 `.github/workflows/omniesggo-ci.yml`（Add file → Create new file，貼下列全文 commit 到本 PR 分支或 main）。
另於 Settings → Secrets and variables → Actions 設定 `CLOUDFLARE_API_TOKEN`（Workers Scripts Edit）與 `CLOUDFLARE_ACCOUNT_ID`，值不入聊天/repo。
secrets 未設定時 deploy job 明確 skip+警告，不假裝成功。

```yaml
name: omniesggo-ci
# DingJun 裁決 2026-12-18：全面自動部署（限 Omniesggo workers.dev 原型）。
# push main → typecheck+test 綠 → 自動 wrangler deploy；PR 只檢查不部署。
# 前置（DingJun 後台設定，值不入 repo/聊天）：repo Secrets
#   CLOUDFLARE_API_TOKEN（Workers Scripts Edit）、CLOUDFLARE_ACCOUNT_ID
# secrets 未設定時 deploy job 明確 skip 並警告，不假裝成功。
on:
  push: {branches: [main], paths: ['omniesggo-worker/**', '.github/workflows/omniesggo-ci.yml']}
  pull_request: {paths: ['omniesggo-worker/**', '.github/workflows/omniesggo-ci.yml']}
defaults:
  run: {working-directory: omniesggo-worker}
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: {node-version: 22}
      - run: npm ci || npm install
      - run: npm run typecheck
      - run: npm run test:all
  deploy:
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
    needs: check
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: 檢查部署 secrets
        id: guard
        env:
          CF_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          CF_ACCOUNT: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
        run: |
          if [ -z "$CF_TOKEN" ] || [ -z "$CF_ACCOUNT" ]; then
            echo "::warning::CLOUDFLARE_API_TOKEN / CLOUDFLARE_ACCOUNT_ID 未設定，跳過自動部署"
            echo "ready=false" >> "$GITHUB_OUTPUT"
          else
            echo "ready=true" >> "$GITHUB_OUTPUT"
          fi
      - uses: actions/setup-node@v4
        if: steps.guard.outputs.ready == 'true'
        with: {node-version: 22}
      - run: npm ci || npm install
        if: steps.guard.outputs.ready == 'true'
      - name: wrangler deploy（workers.dev 原型，mock 無真金鑰）
        if: steps.guard.outputs.ready == 'true'
        env:
          CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          CLOUDFLARE_ACCOUNT_ID: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
        run: npx wrangler deploy
      - name: 線上 smoke
        if: steps.guard.outputs.ready == 'true'
        run: ./tests/smoke_test.sh https://omniesggo-worker.dingjunhong1028.workers.dev
```
