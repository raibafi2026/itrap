# iTrap - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Navigate to Project
```bash
cd /tmp/itrap
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

### Step 4: Open in Browser
```
http://localhost:3000
```

---

## ✨ What You Get

### 📄 **8 Complete Pages**
- ✅ Homepage (Hero + Features + Testimonials)
- ✅ Destinations (Browse & Filter)
- ✅ Tours (Browse & Filter with Pricing)
- ✅ Blog (Articles with Categories)
- ✅ About (Story + Team + Timeline)
- ✅ Contact (Form + FAQ)
- ✅ 404 Page
- ✅ 500 Page

### 🎨 **Premium Design**
- Blue & Purple color scheme
- Smooth animations & transitions
- Mobile-first responsive design
- Professional typography
- Clean, modern aesthetic

### 🛠️ **Production Ready**
- TypeScript for type safety
- Next.js 16.1.1 latest version
- TailwindCSS 4.0
- SEO optimized
- Security headers included
- Performance optimized

---

## 📝 Quick Customization

### 1. Update Site Info
**Edit**: `config/site-metadata.ts`

```typescript
export const siteConfig = {
  name: 'Your Site Name',
  description: 'Your description',
  url: 'https://yourdomain.com',
  contactEmail: 'your@email.com',
  phone: '+1 (XXX) XXX-XXXX',
};
```

### 2. Change Colors
**Edit**: `config/theme-config.ts`

```typescript
export const themeConfig = {
  colors: {
    primary: {
      500: '#YOUR_COLOR', // Change to your brand color
    },
  },
};
```

### 3. Replace Logo
```bash
cp your-logo.svg public/logo.svg
```

### 4. Add Destinations
**Edit**: `config/travel-destinations.ts`

```typescript
{
  id: 'unique-id',
  slug: 'destination-slug',
  name: 'Destination Name',
  region: 'Region',
  country: 'Country',
  description: 'Description...',
  image: 'https://image-url.jpg',
  // ... more fields
}
```

---

## 🔧 Useful Commands

```bash
# Development
npm run dev              # Start dev server with hot reload

# Production
npm run build            # Build for production
npm start                # Start production server

# Code Quality
npm run lint             # Run ESLint
npm run type-check       # Check TypeScript types

# Deployment
npm run export            # Export static site
```

---

## 📁 Project Structure

```
itrap/
├── pages/               # Website pages
│   ├── index.tsx       # Homepage
│   ├── destinations.tsx # Destinations
│   ├── tours.tsx       # Tours
│   ├── blog.tsx        # Blog
│   ├── about.tsx       # About
│   ├── contact.tsx     # Contact
│   ├── 404.tsx         # 404 Page
│   └── 500.tsx         # 500 Page
├── components/          # Reusable components
│   ├── shared/         # Layout components
│   ├── sections/       # Page sections
│   ├── cards/          # Card components
│   └── forms/          # Form components
├── config/             # Configuration
│   ├── site-metadata.ts
│   ├── theme-config.ts
│   └── travel-destinations.ts
├── types/              # TypeScript types
├── public/             # Static files
├── styles/             # CSS files
├── package.json        # Dependencies
└── README.md           # Documentation
```

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
# Follow prompts to connect GitHub and deploy
```

### Deploy to Netlify
1. Push to GitHub
2. Connect repository at netlify.com
3. Build command: `npm run build`
4. Publish directory: `.next`

### Self-Hosted (VPS)
```bash
npm run build
npm install -g pm2
pm2 start "npm start" --name itrap
```

---

## 🎯 Next Steps

### ✅ Phase 1: Customize (30 minutes)
- [ ] Update site name and contact info
- [ ] Change colors to your brand
- [ ] Replace logo
- [ ] Update destinations
- [ ] Customize team members

### ✅ Phase 2: Test (15 minutes)
- [ ] Run `npm run build`
- [ ] Check for TypeScript errors
- [ ] Test all pages on mobile
- [ ] Test all forms
- [ ] Check performance

### ✅ Phase 3: Deploy (10 minutes)
- [ ] Choose hosting (Vercel, Netlify, VPS)
- [ ] Configure domain
- [ ] Set environment variables
- [ ] Enable SSL/HTTPS

### ✅ Phase 4: Enhance (Optional)
- [ ] Add payment gateway
- [ ] Connect booking system
- [ ] Add email notifications
- [ ] Integrate CMS
- [ ] Add user authentication

---

## 💡 Key Features

### Search & Filter
- Destination search by name/country
- Filter by region
- Filter tours by price & difficulty
- Blog category filtering

### Responsive Design
- Mobile (320px) - Optimized
- Tablet (768px) - 2 columns
- Desktop (1024px) - 3 columns
- Wide (1280px+) - Full featured

### Performance
- Image optimization ready
- Code splitting enabled
- Font optimization
- CSS minification
- Fast page loads

### SEO
- Meta tags on all pages
- Open Graph support
- Structured data ready
- Mobile friendly
- Fast load times

---

## 🔐 Security Features

- ✅ Security headers configured
- ✅ XSS protection
- ✅ Input validation ready
- ✅ Environment variables support
- ✅ HTTPS ready

---

## 📚 Learn More

- **Full Documentation**: See `README.md`
- **Setup Guide**: See `IMPLEMENTATION_GUIDE.md`
- **Structure**: See `STRUCTURE_SUMMARY.md`

---

## ❓ Common Questions

**Q: Can I use this for commercial projects?**
A: Yes! MIT licensed - use freely for personal and commercial projects.

**Q: How do I add more pages?**
A: Create new `.tsx` files in `pages/` directory. Next.js will auto-route them.

**Q: Can I change the design?**
A: Yes! All styling is in TailwindCSS classes and can be customized.

**Q: How do I add a blog post?**
A: Add data to `pages/blog.tsx` or create MDX files and use a CMS.

**Q: What about mobile apps?**
A: This is a web-only theme. For mobile apps, export as PWA or create React Native app.

---

## 🎉 You're Ready!

Your premium travel website is ready to customize and launch.

**Start Now:**
```bash
cd /tmp/itrap
npm install
npm run dev
```

Visit `http://localhost:3000` and start building! 🚀

---

**Need Help?**
- Check `README.md` for detailed docs
- See `IMPLEMENTATION_GUIDE.md` for setup steps
- Review `STRUCTURE_SUMMARY.md` for full overview

**Happy building!** 🌍✈️
