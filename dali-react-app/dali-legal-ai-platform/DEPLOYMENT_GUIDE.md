# DALI Legal AI Platform - Deployment Guide

## 🚀 Production Deployment

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Web server (Nginx, Apache, or cloud hosting)
- Domain name (optional)
- SSL certificate (recommended)

### 1. Environment Setup

#### Create Production Environment File
```bash
# .env.production
VITE_OPENAI_API_KEY=your_production_openai_key
VITE_API_BASE_URL=https://your-api-domain.com
VITE_APP_ENV=production
```

#### Install Dependencies
```bash
npm install --production
```

### 2. Build for Production

#### Create Production Build
```bash
npm run build
```

This creates a `dist/` folder with optimized production files.

### 3. Deployment Options

#### Option A: Static Hosting (Vercel, Netlify, GitHub Pages)
```bash
# Deploy to Vercel
npx vercel --prod

# Deploy to Netlify
npx netlify deploy --prod --dir=dist

# Deploy to GitHub Pages
npm run deploy
```

#### Option B: Traditional Web Server

##### Nginx Configuration
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dali-legal-ai/dist;
    index index.html;

    # Handle client-side routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

##### Apache Configuration
```apache
<VirtualHost *:80>
    ServerName your-domain.com
    DocumentRoot /path/to/dali-legal-ai/dist
    
    <Directory /path/to/dali-legal-ai/dist>
        AllowOverride All
        Require all granted
    </Directory>
    
    # Handle client-side routing
    RewriteEngine On
    RewriteBase /
    RewriteRule ^index\.html$ - [L]
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.html [L]
</VirtualHost>
```

### 4. Docker Deployment

#### Dockerfile
```dockerfile
# Build stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Docker Compose
```yaml
version: '3.8'
services:
  dali-legal-ai:
    build: .
    ports:
      - "80:80"
    environment:
      - VITE_OPENAI_API_KEY=${OPENAI_API_KEY}
    restart: unless-stopped
```

### 5. Cloud Deployment

#### AWS S3 + CloudFront
```bash
# Install AWS CLI
aws configure

# Upload to S3
aws s3 sync dist/ s3://your-bucket-name --delete

# Create CloudFront distribution
aws cloudfront create-distribution --distribution-config file://cloudfront-config.json
```

#### Google Cloud Platform
```bash
# Install gcloud CLI
gcloud init

# Deploy to App Engine
gcloud app deploy app.yaml
```

#### Azure Static Web Apps
```bash
# Install Azure CLI
az login

# Deploy
az staticwebapp create --name dali-legal-ai --resource-group myResourceGroup --source https://github.com/your-username/dali-legal-ai
```

### 6. Environment Variables

#### Required Variables
- `VITE_OPENAI_API_KEY` - OpenAI API key
- `VITE_API_BASE_URL` - Backend API URL (if using separate backend)

#### Optional Variables
- `VITE_APP_NAME` - Application name
- `VITE_APP_VERSION` - Application version
- `VITE_ANALYTICS_ID` - Google Analytics ID

### 7. SSL Certificate

#### Let's Encrypt (Free)
```bash
# Install certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d your-domain.com
```

#### Commercial SSL
- Purchase from certificate authority
- Install on web server
- Configure HTTPS redirect

### 8. Monitoring & Logging

#### Application Monitoring
- Google Analytics
- Sentry for error tracking
- LogRocket for session replay

#### Server Monitoring
- Uptime monitoring
- Performance monitoring
- Error logging

### 9. Backup & Recovery

#### Database Backup (if applicable)
```bash
# Daily backup script
pg_dump your_database > backup_$(date +%Y%m%d).sql
```

#### File Backup
```bash
# Backup application files
tar -czf backup_$(date +%Y%m%d).tar.gz /path/to/application
```

### 10. Security Checklist

- [ ] HTTPS enabled
- [ ] Security headers configured
- [ ] API keys secured
- [ ] Input validation
- [ ] Rate limiting
- [ ] CORS configured
- [ ] XSS protection
- [ ] CSRF protection

### 11. Performance Optimization

- [ ] Gzip compression enabled
- [ ] Browser caching configured
- [ ] CDN setup
- [ ] Image optimization
- [ ] Code splitting
- [ ] Lazy loading

### 12. Post-Deployment Testing

- [ ] All features working
- [ ] Performance acceptable
- [ ] Security headers present
- [ ] SSL certificate valid
- [ ] Mobile responsiveness
- [ ] Cross-browser compatibility

---

## Troubleshooting

### Common Issues
1. **404 errors on refresh** - Configure server for client-side routing
2. **API errors** - Check environment variables and CORS
3. **Slow loading** - Enable compression and CDN
4. **SSL issues** - Verify certificate installation

### Support
- Check logs for errors
- Monitor performance metrics
- Test in different browsers
- Verify mobile compatibility
