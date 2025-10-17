# Deployment Guide

This website is optimized for deployment on Vercel, but can be deployed to any platform that supports Next.js.

## Deploy to Vercel (Recommended)

### Method 1: GitHub Integration (Easiest)

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Claude Code workshop website"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com) and sign in

3. Click "Add New Project"

4. Import your GitHub repository

5. Vercel will automatically:
   - Detect Next.js framework
   - Configure build settings
   - Deploy your site
   - Provide a production URL

6. Every push to `main` branch will automatically trigger a new deployment

### Method 2: Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. For production deployment:
   ```bash
   vercel --prod
   ```

## Deploy to Other Platforms

### Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. The output will be in `.next/` directory

3. Deploy using Netlify CLI or drag-and-drop the `.next` folder

### AWS Amplify

1. Connect your GitHub repository to AWS Amplify

2. Build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

### Self-Hosting (VPS / Docker)

1. Build the project:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

3. Use PM2 for process management (optional):
   ```bash
   npm install -g pm2
   pm2 start npm --name "workshop-website" -- start
   pm2 save
   pm2 startup
   ```

## Environment Variables

No environment variables are required for basic deployment.

If you add features that require environment variables (analytics, CMS, etc.), create a `.env.local` file:

```env
# Example
NEXT_PUBLIC_ANALYTICS_ID=your_id_here
```

On Vercel, add these in the project settings under "Environment Variables".

## Custom Domain

### Vercel

1. Go to your project settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

### DNS Settings

Add these records to your DNS provider:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

## Performance Optimization

The website is already optimized with:
- ✅ Static page generation
- ✅ Code splitting
- ✅ Image optimization (when using next/image)
- ✅ CSS purging with Tailwind
- ✅ Minified production builds

### Additional Optimizations

1. **Enable compression** (Vercel does this automatically)

2. **Add images optimization**:
   - Replace `<img>` tags with `next/image`
   - Store images in `/public/images/`

3. **Add analytics**:
   ```bash
   npm install @vercel/analytics
   ```

   Then in `app/layout.tsx`:
   ```tsx
   import { Analytics } from '@vercel/analytics/react'

   // Add <Analytics /> to the layout
   ```

## Troubleshooting

### Build Errors

If you encounter build errors:

1. Clear cache and rebuild:
   ```bash
   rm -rf .next node_modules
   npm install
   npm run build
   ```

2. Check Node.js version (requires 18.x or higher):
   ```bash
   node --version
   ```

### Deployment Issues on Vercel

1. Check build logs in Vercel dashboard
2. Ensure all dependencies are in `package.json` (not just devDependencies)
3. Verify build command is `next build`
4. Verify output directory is `.next`

## Monitoring

After deployment, monitor your website:

- **Vercel Analytics**: Built-in performance metrics
- **Vercel Logs**: Real-time function logs
- **Google Analytics**: Add tracking code if needed
- **Sentry**: Error tracking (optional)

## Updating the Website

1. Make changes locally
2. Test with `npm run dev`
3. Build and verify: `npm run build && npm start`
4. Commit and push to trigger automatic deployment

Or use Vercel CLI:
```bash
vercel --prod
```

## Rollback

If something goes wrong, rollback to a previous deployment in the Vercel dashboard:

1. Go to "Deployments"
2. Find a working deployment
3. Click "..." menu
4. Select "Promote to Production"

## Cost

- **Vercel Free Tier**: Perfect for this site
  - Unlimited deployments
  - Automatic HTTPS
  - Global CDN
  - 100GB bandwidth/month

- **Upgrading**: Only needed for high traffic sites (1M+ monthly visitors)

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [GitHub Issues](https://github.com/vercel/next.js/issues)

---

Happy deploying! 🚀
