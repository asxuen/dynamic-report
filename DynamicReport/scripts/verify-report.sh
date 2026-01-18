#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${1:-http://localhost:5064}"

echo "Using BASE_URL=${BASE_URL}"

create_or_skip() {
  local name="$1"
  local endpoint="$2"
  local payload="$3"

  local status
  status=$(curl -s -o /tmp/resp.json -w '%{http_code}' \
    -H 'Content-Type: application/json' \
    -X POST "${BASE_URL}${endpoint}" \
    -d "${payload}")

  if [[ "${status}" == "201" ]]; then
    echo "${name}: created"
    return 0
  fi

  if [[ "${status}" == "409" ]]; then
    echo "${name}: already exists"
    return 0
  fi

  echo "${name}: failed (status ${status})"
  cat /tmp/resp.json
  echo
  return 1
}

create_or_skip "data-source" "/api/config/data-sources" \
  '{"dataSourceKey":"sample_pg","providerType":"postgres","connectionString":"Host=localhost;Port=5432;Database=sample_db;Username=postgres;Password=CHANGE_ME","displayName":"Sample PostgreSQL","enabled":false}'

create_or_skip "report-definition" "/api/reports" \
  '{"reportKey":"sample_sales","title":"Sample Sales","dslJson":"{\"reportId\":\"sample_sales\",\"title\":\"Sample Sales\",\"globalParams\":[],\"datasets\":[{\"id\":\"ds_sales\",\"dataSourceKey\":\"sample_pg\",\"mainTable\":{\"name\":\"orders\",\"alias\":\"o\"},\"joins\":[],\"queryLogic\":{\"filters\":[],\"groupBy\":[],\"orderBy\":[]},\"fields\":[{\"source\":\"o.id\",\"alias\":\"id\",\"dataType\":\"int\"},{\"source\":\"o.amount\",\"alias\":\"amount\",\"dataType\":\"decimal\"}]}],\"components\":[]}","version":1}'

echo "Executing report (requires sample_db with orders table)..."
status=$(curl -s -o /tmp/resp.json -w '%{http_code}' \
  -H 'Content-Type: application/json' \
  -X POST "${BASE_URL}/api/report/execute" \
  -d '{"reportKey":"sample_sales","datasetId":"ds_sales","parameters":{},"pageNumber":1,"pageSize":20}')

if [[ "${status}" != "200" ]]; then
  echo "execute failed (status ${status})"
  cat /tmp/resp.json
  echo
  exit 1
fi

echo "execute ok"
