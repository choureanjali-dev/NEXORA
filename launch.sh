#!/bin/sh
# Usage: ./launch.sh [public-api-url]   e.g. ./launch.sh https://api.example.com/api
set -e
[ -n "$1" ] && sed -i.bak "s|^VITE_API_URL=.*|VITE_API_URL=$1|" .env
docker compose up --build -d
echo "Frontend: http://localhost:8080   API health: http://localhost:4000/api/health"
