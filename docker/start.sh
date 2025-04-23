#!/bin/sh

echo "Running start.sh"

# Log environment variables
echo "Environment variables:"
echo "FRONTEND_PORT: $FRONTEND_PORT"
echo "BACKEND_PORT: $BACKEND_PORT"
echo "BACKEND_URL: $BACKEND_URL"
echo "NODE_ENV: $NODE_ENV"


export POSTGRES_URL=postgresql://postgres:6kkno98jZplMb4OgMv1i@softeng-db.chc0kyqg0czv.us-east-2.rds.amazonaws.com:5432/postgres?schema=public
echo "POSTGRES_URL: ${POSTGRES_URL}"

#echo "POSTGRES_URL: $POSTGRES_URL"

# Wait for Postgres to be ready
#echo "Waiting for PostgreSQL to be ready..."
#until pg_isready -h "$POSTGRES_HOST" -p "$POSTGRES_PORT" -U "$POSTGRES_USER" > /dev/null 2>&1; do
#  echo "PostgreSQL is unavailable - sleeping"
#  sleep 2
#done
#echo "PostgreSQL is up - continuing"

# Push schema to DB
yarn workspace database push
yarn workspace database push

# Build the frontend
#echo "Building frontend..."
#cd /app/apps/frontend
#yarn build

# Start the backend server in the background
echo "Starting backend..."
cd /app/apps/backend
PORT=$BACKEND_PORT yarn docker:run &
BACKEND_PID=$!

# Handle signals properly
trap "kill $BACKEND_PID; exit" SIGINT SIGTERM

# Start nginx in the foreground
echo "Starting nginx..."

# Generate nginx.conf from template
envsubst '${BACKEND_PORT} ${FRONTEND_PORT}' < /etc/nginx/http.d/template > /etc/nginx/http.d/default.conf

# Start NGINX
nginx -g "daemon off;"