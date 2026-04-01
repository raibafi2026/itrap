# iTrap - Premium Travel Theme

A high-quality, production-ready Next.js travel website theme featuring beautiful UI, comprehensive functionality, and premium ThemeForest-style design.

## 🎯 Overview

iTrap is a complete travel booking and destination showcase platform built with:
- **Next.js 16.1.1** - Latest React framework
- **TypeScript** - Full type safety
- **TailwindCSS** - Modern, responsive design
- **Responsive** - Mobile-first approach
- **SEO Optimized** - Built-in meta tags and structured data

## ✨ Features

### 8 Fully-Functional Pages

1. **Homepage** - Hero banner, featured destinations, testimonials, value propositions
2. **Destinations** - Browse, search, and filter destinations with detailed cards
3. **Destination Detail** - Full destination pages with gallery, highlights, and booking
4. **Tours** - Browse and filter tour packages with pricing and details
5. **Tour Detail** - Full itinerary, includes/excludes, reviews, and booking
6. **Blog** - Travel articles, guides, and stories with categories
7. **About** - Company story, team, values, timeline, and statistics
8. **Contact** - Contact form, FAQ, support info, and map

### Additional Pages
- 404 Error Page
- 500 Error Page

### Components
- **Responsive Header** with mobile menu
- **Footer** with newsletter signup
- **Hero Banner** component
- **Destination Cards** with ratings and highlights
- **Tour Packages** with pricing and filters
- **Testimonial Sections**
- **Contact Forms** with validation
- **FAQ Accordion**
- **Team Section**
- **Timeline Component**

### Design Features
- **Premium Color Scheme** - Modern blues and accent colors
- **Smooth Animations** - Hover effects and transitions
- **Professional Typography** - Custom font selection
- **Spacing System** - Consistent padding and margins
- **Shadow Effects** - Depth and hierarchy
- **Responsive Grid Layouts** - 1-4 columns based on device
- **Dark Mode Ready** - Built-in dark mode support
- **Accessibility** - WCAG compliant

## 🚀 Getting Started

### Prerequisites
- Node.js 22.10+
- npm 10.2+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd itrap

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm build

# Start production server
npm start
```

Visit `http://localhost:3000` to see your site live.

## 📁 Project Structure

```
itrap/
├── config/
│   ├── site-metadata.ts       # Site config, nav links, footer links
│   ├── theme-config.ts        # Colors, typography, spacing
│   ├── travel-destinations.ts # Destination data
│   └── tour-packages.ts       # Tour package data
├── pages/
│   ├── index.tsx              # Homepage
│   ├── destinations.tsx       # All destinations
│   ├── tours.tsx              # All tours
│   ├── blog.tsx               # Blog listing
│   ├── about.tsx              # About page
│   ├── contact.tsx            # Contact page
│   ├── 404.tsx                # Not found
│   └── 500.tsx                # Server error
├── components/
│   ├── shared/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   └── Breadcrumb.tsx
│   ├── sections/
│   │   ├── HeroBanner.tsx
│   │   ├── FeaturedDestinations.tsx
│   │   ├── TourGrid.tsx
│   │   ├── Testimonials.tsx
│   │   └── ...more sections
│   ├── cards/
│   │   ├── DestinationCard.tsx
│   │   ├── TourCard.tsx
│   │   └── BlogCard.tsx
│   └── forms/
│       ├── ContactForm.tsx
│       └── BookingForm.tsx
├── types/
│   └── index.ts               # TypeScript interfaces
├── styles/
│   ├── globals.css
│   ├── variables.css
│   └── animations.css
├── public/
│   ├── images/
│   ├── icons/
│   └── logo.svg
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 🎨 Customization

### Change Colors
Edit `config/theme-config.ts`:
```typescript
export const themeConfig = {
  colors: {
    primary: { /* Your colors */ },
    secondary: { /* Your colors */ }
  }
}
```

### Update Site Metadata
Edit `config/site-metadata.ts`:
```typescript
export const siteConfig = {
  name: 'Your Site Name',
  description: 'Your description',
  url: 'https://yoursite.com',
  contactEmail: 'your@email.com',
  // ... more config
}
```

### Add Destinations
Edit `config/travel-destinations.ts`:
```typescript
export const destinations: Destination[] = [
  {
    id: 'unique-id',
    slug: 'destination-slug',
    name: 'Destination Name',
    // ... more fields
  }
]
```

### Customize Components
All components are modular and accept props for flexibility:
```typescript
<HeroBanner
  title="Custom Title"
  subtitle="Custom Subtitle"
  backgroundImage="URL"
  ctaText="Custom Button"
/>
```

## 📱 Responsive Design

- **Mobile** (320px) - Single column, optimized touch targets
- **Tablet** (768px) - Two-column layouts
- **Desktop** (1024px+) - Three-column grids
- **Wide** (1280px+) - Full featured layouts

## 🔍 SEO

- Meta tags on all pages
- Open Graph support
- Structured data ready
- XML sitemap compatible
- Mobile-friendly design
- Fast page load optimization

## ✅ Performance

- Image optimization ready
- Code splitting
- Font optimization
- CSS minification
- Fast refresh in development
- Production build optimization

## 🎯 Next Steps

1. **Customize Branding**
   - Update logo in `public/logo.svg`
   - Modify colors in `config/theme-config.ts`
   - Update site metadata in `config/site-metadata.ts`

2. **Add Content**
   - Add destinations in `config/travel-destinations.ts`
   - Create blog posts in content/blog/
   - Update team members in About page

3. **Set Up Backend**
   - Connect to booking system
   - Integrate payment gateway
   - Set up email notifications
   - Add database for content management

4. **Deploy**
   - Deploy to Vercel (recommended)
   - Configure environment variables
   - Set up CI/CD pipeline
   - Monitor performance

## 📦 Dependencies

- `next` - React framework
- `react` - UI library
- `tailwindcss` - Styling
- `typescript` - Type safety

## 🔐 Security

- Security headers configured
- XSS protection
- CSRF token ready
- Input validation ready
- SSL/TLS recommended

## 📄 License

MIT - Feel free to use for personal and commercial projects

## 🤝 Support

For issues, questions, or suggestions, please contact:
- Email: support@itrap.travel
- Website: https://itrap.travel

## 🎉 Credits

Built with ❤️ by iTrap Team

Inspired by premium ThemeForest travel themes and modern web design best practices.

---

**Ready to launch your travel platform?** Start customizing and deploying today!
