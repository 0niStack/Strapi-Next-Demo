#!/usr/bin/env bash
set -u
ok() { echo "PASS $1"; }
ko() { echo "FAIL $1"; rc=1; }
rc=0
curl -fsS http://localhost:1337/_health -o /dev/null -w '' && ok strapi-health || ko strapi-health
curl -fsS http://localhost:1337/api/articles | grep -q '"slug":"hello-strapi"' && ok strapi-api || ko strapi-api
curl -fsS http://localhost:3000 | grep -q 'Hello Strapi' && ok next-list || ko next-list
curl -fsS http://localhost:3000/articles/hello-strapi | grep -q 'Hello Strapi' && ok next-detail || ko next-detail
exit $rc
