# ICD-10 Coding System - Deployment Guide

## Prerequisites

- Node.js 18+ installed
- PostgreSQL 15+ installed and running
- npm or yarn package manager
- Domain name (for production)
- SSL certificate (for production)

## Local Development Setup

### 1. Clone and Install

```bash
git clone <repository-url>
cd icd10-coding-system
npm install
```

### 2. Environment Configuration

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Database
DATABASE_URL=postgresql://postgres:password@localhost:5432/icd10_db
DB_HOST=localhost
DB_PORT=5432
DB_NAME=icd10_db_dev
DB_USER=postgres
DB_PASSWORD=your_password

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
PORT=3000

# Authentication
NEXTAUTH_SECRET=your-super-secret-key-min-32-characters
NEXTAUTH_URL=http://localhost:3000
```

### 3. Initialize Database

```bash
# Create database
createdb icd10_db_dev

# Run migrations and seed data
npm run db:init
```

### 4. Start Development Server

```bash
npm run dev
```

Visit http://localhost:3000

## Production Deployment

### Option 1: Docker (Recommended)

```bash
# Build and run with Docker Compose
docker-compose up -d
```

### Option 2: VPS/Dedicated Server

#### 1. Server Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Install PM2
sudo npm install -g pm2
```

#### 2. Database Setup

```bash
# Create PostgreSQL user and database
sudo -u postgres psql
CREATE DATABASE icd10_db_prod;
CREATE USER icd10_user WITH ENCRYPTED PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE icd10_db_prod TO icd10_user;
\q
```

#### 3. Application Setup

```bash
# Clone repository
git clone <repository-url> /var/www/icd10-system
cd /var/www/icd10-system

# Install dependencies
npm install --production

# Configure environment
cp .env.example .env
nano .env  # Edit with production values

# Run migrations
npm run migrate
npm run seed

# Build application
npm run build
```

#### 4. Start with PM2

```bash
# Start application
pm2 start npm --name "icd10-system" -- start

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
```

#### 5. Setup Nginx Reverse Proxy

```bash
# Install Nginx
sudo apt install -y nginx

# Create Nginx configuration
sudo nano /etc/nginx/sites-available/icd10-system
```

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/icd10-system /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

#### 6. Setup SSL with Let's Encrypt

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Obtain certificate
sudo certbot --nginx -d your-domain.com

# Auto-renewal is setup automatically
```

### Option 3: Vercel (Frontend only)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

**Note:** You'll need separate PostgreSQL hosting (e.g., Supabase, Railway)

## Environment Variables (Production)

```env
# Database (Production)
DATABASE_URL=postgresql://user:pass@host:5432/db_name
DB_HOST=your-db-host.com
DB_PORT=5432
DB_NAME=icd10_db_prod
DB_USER=icd10_user
DB_PASSWORD=secure_strong_password
DB_SSL=true

# Application
NEXT_PUBLIC_APP_URL=https://your-domain.com
NODE_ENV=production
PORT=3000

# Authentication (MUST CHANGE)
NEXTAUTH_SECRET=generate-a-very-long-random-secret-string-here
NEXTAUTH_URL=https://your-domain.com

# Email (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# Monitoring (Optional)
SENTRY_DSN=your-sentry-dsn
```

## Post-Deployment Checklist

- [ ] Database is initialized with migrations
- [ ] ICD codes are seeded
- [ ] Default admin password changed
- [ ] Environment variables secured
- [ ] SSL certificate installed
- [ ] Firewall configured
- [ ] Database backups scheduled
- [ ] Monitoring setup (optional)
- [ ] Error logging configured
- [ ] Performance testing completed

## Database Backup

### Automated Backup Script

Create `/scripts/backup.sh`:

```bash
#!/bin/bash
BACKUP_DIR="/var/backups/icd10"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="icd10_db_prod"

mkdir -p $BACKUP_DIR
pg_dump $DB_NAME | gzip > $BACKUP_DIR/backup_$DATE.sql.gz

# Keep only last 7 days
find $BACKUP_DIR -name "*.sql.gz" -mtime +7 -delete
```

Setup cron job:
```bash
crontab -e
# Add: 0 2 * * * /scripts/backup.sh
```

## Monitoring

### PM2 Monitoring

```bash
# View logs
pm2 logs icd10-system

# Monitor resources
pm2 monit

# View status
pm2 status
```

### Health Check Endpoint

Create health check at `/api/health`:
```
GET https://your-domain.com/api/health
```

## Troubleshooting

### Database Connection Issues

```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Check database exists
sudo -u postgres psql -l

# Test connection
psql -h localhost -U icd10_user -d icd10_db_prod
```

### Application Won't Start

```bash
# Check PM2 logs
pm2 logs icd10-system --err

# Check Node version
node --version  # Should be 18+

# Rebuild application
npm run build
pm2 restart icd10-system
```

### High Memory Usage

```bash
# Adjust PM2 configuration
pm2 start npm --name "icd10-system" --max-memory-restart 1G -- start
```

## Scaling

### Horizontal Scaling

Use PM2 cluster mode:
```bash
pm2 start npm --name "icd10-system" -i max -- start
```

### Database Scaling

- Setup read replicas for PostgreSQL
- Implement connection pooling
- Add Redis for caching

## Security

### Firewall Rules

```bash
# Allow SSH, HTTP, HTTPS
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

### Database Security

- Change default PostgreSQL port
- Enable SSL connections
- Restrict access by IP
- Use strong passwords
- Regular security updates

## Updates

### Application Updates

```bash
cd /var/www/icd10-system
git pull
npm install
npm run migrate  # If new migrations
npm run build
pm2 restart icd10-system
```

## Support

For issues during deployment:
- Check logs: `pm2 logs`
- Review Nginx logs: `/var/log/nginx/error.log`
- Database logs: `/var/log/postgresql/`

---

**Important Security Notes:**
1. Never commit `.env` files
2. Change all default passwords
3. Use strong database passwords
4. Enable firewall
5. Keep system updated
6. Setup automated backups
7. Monitor logs regularly
