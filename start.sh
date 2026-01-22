#!/bin/bash
# ╔═══════════════════════════════════════════════════════════════════════════╗
# ║  Shell Shock Diner - Startup Script                                       ║
# ║  CTF Challenge Launcher                                                   ║
# ╚═══════════════════════════════════════════════════════════════════════════╝

set -e

echo "╔═══════════════════════════════════════════════════════════════╗"
echo "║   🍔  BYTE'S DINER - Starting Up...                          ║"
echo "║   CTF Challenge: OS Command Injection                         ║"
echo "╚═══════════════════════════════════════════════════════════════╝"

# Check if flag file exists
if [ -f "/opt/secret/evidence.txt" ]; then
    echo "[+] Flag file verified at /opt/secret/evidence.txt"
else
    echo "[-] Warning: Flag file not found, creating..."
    mkdir -p /opt/secret
    echo "EXPLOIT3RS{c0mm4nd_1nj3ct10n_0rd3r_up_2024}" > /opt/secret/evidence.txt
fi

# Check ping availability (required for the challenge)
if command -v ping &> /dev/null; then
    echo "[+] Ping command available"
else
    echo "[-] Warning: Ping command not found"
fi

echo "[*] Starting Flask application on port 80..."
echo ""

# Start the application
# Using gunicorn for production, falling back to Flask dev server
if command -v gunicorn &> /dev/null; then
    exec gunicorn --bind 0.0.0.0:80 --workers 2 --timeout 30 app:app
else
    exec python app.py
fi
