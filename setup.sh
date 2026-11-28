#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
[ -f .env ] && { echo ".env already exists"; exit 0; }
r() { openssl rand -hex 16; }
cat > .env <<EOT
DB_PASSWORD=$(r)
APP_KEYS=$(r),$(r),$(r),$(r)
API_TOKEN_SALT=$(r)
ADMIN_JWT_SECRET=$(r)
TRANSFER_TOKEN_SALT=$(r)
ENCRYPTION_KEY=$(r)
JWT_SECRET=$(r)
EOT
echo ".env created"
