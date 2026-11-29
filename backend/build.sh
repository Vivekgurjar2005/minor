#!/usr/bin/env bash
# Render.com Build Script for v2cskillkart Django Backend
# This runs automatically on every deploy

set -o errexit  # Exit on error

echo "=== Installing Python dependencies ==="
pip install --upgrade pip
pip install -r requirements.txt

echo "=== Collecting static files ==="
python manage.py collectstatic --no-input

echo "=== Running database migrations ==="
python manage.py migrate --no-input

echo "=== Seeding initial data (10 trades + demo providers) ==="
python seed_data.py

echo "=== Build complete! ==="
