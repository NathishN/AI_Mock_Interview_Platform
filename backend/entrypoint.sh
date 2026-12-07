#!/bin/sh
set -e
echo "Running migrations..."
alembic upgrade head
echo "Bootstrapping rubrics/admin..."
python -m app.scripts.bootstrap
echo "Starting Uvicorn server (background question seeding runs on startup)..."
exec uvicorn app.main:app --host 0.0.0.0 --port "${PORT:-8000}" --proxy-headers
