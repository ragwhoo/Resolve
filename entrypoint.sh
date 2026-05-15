#!/bin/sh
set -e

echo "Running Prisma migrations..."
npx prisma generate
npx prisma db push --accept-data-loss
echo "Running seed..."
npx tsx prisma/seed.ts

echo "Starting application..."
exec node server.js
