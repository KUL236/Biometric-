# Deployment Guide for Netlify

## Prerequisites
- GitHub account
- Netlify account
- Backend deployed (Railway/Render)

## Step 1: Prepare Your Repository

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/biometric-platform.git
git push -u origin main
```

## Step 2: Deploy Frontend to Netlify

1. **Connect Netlify to GitHub**
   - Visit netlify.com
   - Click "New site from Git"
   - Choose "GitHub"
   - Authorize Netlify
   - Select your repository

2. **Configure Build Settings**
   - Owner: Your GitHub account
   - Branch: main
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `.next`

3. **Add Environment Variables**
   - Click "Build & deploy" → "Environment"
   - Add variable: `NEXT_PUBLIC_API_URL`
   - Value: Your backend API URL (e.g., `https://your-backend.railway.app/api`)

4. **Deploy**
   - Click "Deploy"
   - Netlify will build and deploy
   - Your site will be live at the provided URL

## Step 3: Deploy Backend to Railway

1. **Create Railway Account**
   - Visit railway.app
   - Sign up with GitHub

2. **Create New Project**
   - Click "Create a new project"
   - Select "Deploy from GitHub repo"
   - Connect repository

3. **Configure Backend**
   - Root directory: `backend`
   - Watch paths: `backend`

4. **Add Environment Variables**
   ```
   NODE_ENV=production
   PORT=3000
   
   DB_HOST=your-postgres-host
   DB_PORT=5432
   DB_NAME=biometric_db
   DB_USER=postgres
   DB_PASSWORD=your_password
   
   JWT_SECRET=your_super_secret_jwt_key_min_32_chars
   
   FRONTEND_URL=https://your-netlify-site.netlify.app
   ```

5. **Connect Database**
   - Add PostgreSQL plugin
   - Auto-populates DB variables
   - Migrations run automatically

6. **Deploy**
   - Railway auto-deploys on push
   - Watch deployment logs

## Step 4: Connect Frontend to Backend

After backend is deployed:

1. Copy backend URL (e.g., `https://your-backend.railway.app/api`)
2. Go to Netlify site settings
3. Update `NEXT_PUBLIC_API_URL` to backend URL
4. Trigger rebuild

## Step 5: Test Everything

1. Visit your Netlify URL
2. Test login with OTP
3. Verify face recognition
4. Try scholarship application
5. Check admin logs

## Update Your Domain (Optional)

1. In Netlify → Site settings → Domain management
2. Add custom domain
3. Update DNS records

## Monitoring

### Netlify
- Check build logs: Site settings → Deplogs
- Monitor performance: Analytics tab

### Railway
- Check logs: Logs tab
- Monitor metrics: Observability

## Troubleshooting

### Frontend shows "Connection refused"
- Verify backend URL in `.env`
- Check backend is deployed and running
- Test API manually: `curl https://backend-url/api/health`

### Backend crashes on deploy
- Check environment variables
- Verify database connection string
- Check logs in Railway dashboard

### Database connection fails
- Verify PostgreSQL is running
- Check connection string format
- Ensure IP whitelist includes Railway

## Custom Domain Setup

### Railway Backend
1. Go to Settings → Custom Domain
2. Add your domain
3. Update DNS records (show in Railway)

### Netlify Frontend
1. Domain management → Add custom domain
2. Follow Netlify DNS setup or use nameservers

## Production Checklist

- [ ] Backend deployed to Railway
- [ ] Database configured and migrated
- [ ] Frontend deployed to Netlify
- [ ] Environment variables set correctly
- [ ] Backend URL updated in frontend
- [ ] HTTPS enabled (auto)
- [ ] Custom domain configured (optional)
- [ ] Test all features
- [ ] Monitor logs for errors
- [ ] Set up email notifications for deployments
- [ ] Enable automatic deployments

## Continuous Deployment

Both Netlify and Railway auto-deploy on push:

```bash
git push origin main
# Both platforms rebuild and redeploy automatically
```

## Performance Optimization

### Frontend
```bash
# Before deployment
npm run build
# Check .next folder size
```

### Backend
- Enable compression
- Configure caching headers
- Optimize database queries

## Cost Estimate

### Netlify (Frontend)
- Free tier: 300 minutes/month
- Paid: $19-99/month

### Railway (Backend)
- Free tier: $5/month usage
- Typical usage: $10-20/month

### Database (PostgreSQL)
- Railway: $15-30/month
- Separate provider: $10-50/month

Total monthly cost: $30-100+

---

Need help? Check the main README.md or documentation links
