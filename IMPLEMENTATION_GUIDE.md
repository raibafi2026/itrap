# iTrap Implementation Guide

Complete step-by-step guide to set up, customize, and deploy your iTrap travel website.

## 📋 Table of Contents

1. [Initial Setup](#initial-setup)
2. [Project Structure](#project-structure)
3. [Customization Guide](#customization-guide)
4. [Content Management](#content-management)
5. [Deployment](#deployment)
6. [Performance Optimization](#performance-optimization)
7. [Security](#security)

## 🚀 Initial Setup

### Step 1: Clone & Install

```bash
# Clone repository
git clone <repository-url>
cd itrap

# Install dependencies
npm install

# Verify installation
npm run lint
npm run type-check
```

### Step 2: Environment Setup

Create `.env.local`:
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=iTrap
NEXT_PUBLIC_CONTACT_EMAIL=hello@itrap.travel
```

### Step 3: Development

```bash
# Start dev server (hot reload enabled)
npm run dev

# Open http://localhost:3000
# Edit files and see changes instantly
```

## 🎨 Customization Guide

### 1. Update Site Identity

**File**: `config/site-metadata.ts`

```typescript
export const siteConfig = {
  name: 'Your Site Name',
  description: 'Your description',
  url: 'https://yourdomain.com',
  contactEmail: 'your@email.com',
  phone: '+1 (XXX) XXX-XXXX',
  address: 'Your Address',
  links: {
    twitter: 'https://twitter.com/yourhandle',
    instagram: 'https://instagram.com/yourhandle',
    facebook: 'https://facebook.com/yourpage',
    linkedin: 'https://linkedin.com/company/yourcompany'
  }
};
```

### 2. Customize Colors & Theme

**File**: `config/theme-config.ts`

```typescript
export const themeConfig = {
  colors: {
    primary: {
      500: '#0ea5e9', // Change to your brand color
      600: '#0284c7',
      700: '#0369a1',
    },
    secondary: {
      500: '#8b5cf6', // Change accent color
    },
    // ... update all colors
  },
};
```

Also update `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: { /* Your colors */ },
      secondary: { /* Your colors */ }
    }
  }
}
```

### 3. Update Logo & Branding

```bash
# Replace logo
cp your-logo.svg public/logo.svg

# Add favicon
cp your-favicon.ico public/favicon.ico
```

Update `components/shared/Header.tsx`:
```typescript
<Link href="/" className="flex items-center space-x-2">
  <img src="/logo.svg" alt="Logo" className="w-10 h-10" />
  <span>Your Brand Name</span>
</Link>
```

### 4. Add Destinations

**File**: `config/travel-destinations.ts`

```typescript
export const destinations: Destination[] = [
  {
    id: 'paris',
    slug: 'paris',
    name: 'Paris',
    region: 'Europe',
    country: 'France',
    description: '...',
    image: 'https://images.unsplash.com/...',
    images: ['...', '...'],
    rating: 4.9,
    reviews: 500,
    highlights: ['Eiffel Tower', 'Louvre', '...'],
    bestTimeToVisit: 'April to October',
    duration: '5-7 days',
    // ... more fields
  }
];
```

### 5. Update Navigation Links

**File**: `config/site-metadata.ts`

```typescript
export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Your Page', href: '/your-page' },
  // ... add your links
];
```

## 📝 Content Management

### Blog Posts

Create blog posts in `content/blog/`:
```
content/blog/
├── post-1.md
├── post-2.md
└── post-3.md
```

Frontmatter format:
```markdown
---
title: "Blog Post Title"
author: "Author Name"
date: "2024-03-15"
category: "Destinations"
image: "https://..."
excerpt: "Short description"
---

Your content here...
```

### Page Content

Create static pages:
```
content/pages/
├── privacy-policy.md
├── terms-of-service.md
└── faq.md
```

### Team Members

Update `pages/about.tsx`:
```typescript
const teamMembers = [
  {
    name: 'Person Name',
    position: 'Job Title',
    image: 'https://...',
    bio: 'Bio text'
  }
];
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts to connect GitHub and deploy
```

**Environment Variables on Vercel**:
1. Go to Project Settings → Environment Variables
2. Add production variables:
   - `NEXT_PUBLIC_SITE_URL=https://yourdomain.com`
   - Any API keys needed

### Deploy to Netlify

```bash
# Build
npm run build

# Deploy (using Netlify UI)
# 1. Connect GitHub repository
# 2. Build command: npm run build
# 3. Publish directory: .next
```

### Self-Hosted (VPS)

```bash
# Build
npm run build

# Install PM2
npm install -g pm2

# Create ecosystem config
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'itrap',
    script: 'npm',
    args: 'start',
    instances: 4,
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      NEXT_PUBLIC_SITE_URL: 'https://yourdomain.com'
    }
  }]
};
EOF

# Start app
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

## ⚡ Performance Optimization

### Image Optimization

```typescript
import Image from 'next/image';

// Replace img tags with Next.js Image
<Image
  src="/image.jpg"
  alt="Description"
  width={800}
  height={600}
  priority // For above-the-fold images
/>
```

### Code Splitting

```typescript
import dynamic from 'next/dynamic';

// Lazy load heavy components
const HeavyComponent = dynamic(() => import('./Heavy'), {
  loading: () => <div>Loading...</div>
});
```

### Optimize Fonts

Update `pages/_document.tsx`:
```typescript
import { Merriweather } from '@next/font/google';

const merriweather = Merriweather({ subsets: ['latin'] });

export default function Document() {
  return (
    <html className={merriweather.className}>
      {/* ... */}
    </html>
  );
}
```

### Enable Caching

Update `next.config.js`:
```javascript
headers: async () => {
  return [
    {
      source: '/images/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
  ];
}
```

## 🔒 Security

### Environment Variables

Create `.env.local` (never commit):
```env
# Never expose sensitive keys
DATABASE_URL=your_db_url
API_SECRET=your_secret
NEXT_PUBLIC_ANALYTICS_ID=public_id
```

### Headers Security

Already configured in `next.config.js`:
- X-Content-Type-Options
- X-Frame-Options
- X-XSS-Protection

### Input Validation

```typescript
// Example form validation
const validateEmail = (email: string) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validatePhone = (phone: string) => {
  return /^\d{10,}$/.test(phone.replace(/\D/g, ''));
};
```

### SQL Injection Prevention

Use parameterized queries (when adding backend):
```typescript
// ❌ Don't do this
db.query(`SELECT * FROM users WHERE id = ${userId}`);

// ✅ Do this
db.query('SELECT * FROM users WHERE id = ?', [userId]);
```

## 🗂️ File Organization Best Practices

```
components/
├── shared/        # Layout components (Header, Footer)
├── sections/      # Page sections (Hero, Features)
├── cards/         # Card components (DestinationCard)
├── forms/         # Form components (ContactForm)
└── common/        # Reusable UI (Button, Badge)

pages/
├── api/           # API routes (when needed)
├── index.tsx      # Homepage
└── [slug].tsx     # Dynamic routes

config/
├── site-metadata.ts   # Site config
├── theme-config.ts    # Theme/colors
└── data.ts            # Content data

types/
└── index.ts        # All TypeScript interfaces

lib/
├── utils.ts        # Utility functions
└── api.ts          # API helpers
```

## 📊 Analytics Setup

Add Google Analytics:

```typescript
// pages/_app.tsx
import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function App({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = (url) => {
      window.gtag?.pageview({
        page_path: url,
      });
    };
    router.events.on('routeChangeComplete', handleRouteChange);
  }, [router.events]);

  return <Component {...pageProps} />;
}
```

## 🔗 Integrations

### Payment Gateway

Add Stripe integration:
```bash
npm install stripe @stripe/react-js
```

### Email Service

Add Sendgrid:
```bash
npm install @sendgrid/mail
```

### CMS

Add Sanity integration:
```bash
npm install next-sanity
```

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### TypeScript Errors
```bash
# Check types
npm run type-check

# Fix all issues
npm run lint -- --fix
```

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [React Docs](https://react.dev)
- [TypeScript Docs](https://www.typescriptlang.org/docs)

## ✨ What's Next

1. ✅ Basic site is running
2. ⬜ Connect booking system
3. ⬜ Add payment gateway
4. ⬜ Set up email notifications
5. ⬜ Add database
6. ⬜ Implement admin panel
7. ⬜ Launch marketing campaign

Good luck! 🚀
