#!/usr/bin/env bash
set -euo pipefail
BASE_URL="${1:-http://127.0.0.1:8787}"
echo "Omniesggo smoke: ${BASE_URL}"
test "$(curl -s -o /dev/null -w '%{http_code}' "${BASE_URL}/health")" = 200; echo "[1/6] health OK"
curl -s "${BASE_URL}/api/openapi.json" | grep -q '"openapi":"3.1.0"'; echo "[2/6] openapi OK"
curl -s "${BASE_URL}/api/badge.svg?score=8&root=a3f8c2" | grep -q '<svg'; echo "[3/6] badge OK"
CODE=$(curl -s -o /dev/null -w '%{http_code}' -X POST "${BASE_URL}/api/intel/scan" -H 'Content-Type: application/json' -d '{"item":{"source_name":"smoke-test","source_url":"https://example.com/smoke-cbam","category":"REGULATION","title":"CBAM 煙霧測試訊號","summary":"驗證評分與 Hash Lock。","published_at":"2026-12-18T08:00:00Z","related_standards":["CBAM"]}}')
test "$CODE" = 201 -o "$CODE" = 200; echo "[4/6] intel OK ($CODE)"
curl -s "${BASE_URL}/api/intel/hot?limit=5" | grep -q '"mode"'; echo "[5/6] intel/hot OK"
curl -s "${BASE_URL}/api/intel/company?q=example.com" | grep -q '"past_events"'; echo "[6/6] intel/company OK"
curl -s "${BASE_URL}/api/skillbook" | grep -q 'intel-radar'; echo "[7/8] skillbook OK"
curl -s "${BASE_URL}/api/cold-start" | grep -q '"mode"'; echo "[8/8] cold-start OK"
echo "smoke PASS"
