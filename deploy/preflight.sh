#!/usr/bin/env bash
set -euo pipefail
echo '=== Host memory ==='
free -h
echo '=== Disk ==='
df -h
echo '=== Container usage ==='
docker stats --no-stream --format 'table {{.Name}}\t{{.MemUsage}}\t{{.CPUPerc}}'
echo '=== Port 8195 ==='
ss -ltnp '( sport = :8195 )'
echo '=== Enterprise containers ==='
docker ps --filter label=com.docker.compose.project=bro-world-enterprise --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'
echo 'Read-only report. Operator must review capacity, existing port owner and Plesk settings.'
