# ╔═══════════════════════════════════════════════════════════════════════════╗
# ║  Shell Shock Diner - CTF Challenge                                        ║
# ║  Category: Web Exploitation (OS Command Injection)                        ║
# ║  Difficulty: Easy                                                         ║
# ║                                                                           ║
# ║  DUNGEON Platform Deployment                                              ║
# ║  Port: 80                                                                 ║
# ╚═══════════════════════════════════════════════════════════════════════════╝

FROM python:3.11-slim

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
ENV FLASK_APP=app.py
ENV FLASK_ENV=production

# Install system dependencies
# iputils-ping is required for the ping command used in the vulnerable endpoint
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
    iputils-ping \
    && rm -rf /var/lib/apt/lists/* \
    && apt-get clean

# Create non-root user for security (though CTF allows command injection)
RUN useradd -m -s /bin/bash diner

# Set working directory
WORKDIR /app

# Copy requirements first for better caching
COPY requirements.txt .

# Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy application files
COPY . .

# Create the flag file
# Flag: EXPLOIT3RS{c0mm4nd_1nj3ct10n_0rd3r_up_2024}
RUN mkdir -p /opt/secret && \
    echo "EXPLOIT3RS{c0mm4nd_1nj3ct10n_0rd3r_up_2024}" > /opt/secret/evidence.txt && \
    chmod 644 /opt/secret/evidence.txt

# Set proper permissions
RUN chown -R diner:diner /app

# Make start script executable
RUN chmod +x /app/start.sh

# Expose port 80
EXPOSE 80

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:80/health || exit 1

# Run as non-root user
USER diner

# Start the application
CMD ["python", "app.py"]
