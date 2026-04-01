# iTrap - Premium Travel Theme
## Project Structure (Nextplate-based)

```
itrap/
├── config/
│   ├── site-metadata.ts          # Global site config
│   ├── theme-config.ts           # Colors, typography, spacing
│   ├── travel-destinations.ts    # Destination data
│   └── tour-packages.ts          # Tour package data
├── content/
│   ├── destinations/             # Markdown destination pages
│   ├── blog/                      # Travel blog posts
│   ├── tours/                     # Tour details
│   └── pages/                     # Static pages (about, contact, etc)
├── components/
│   ├── shared/                    # Layout components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   └── Breadcrumb.tsx
│   ├── sections/                  # Page sections
│   │   ├── HeroBanner.tsx
│   │   ├── FeaturedDestinations.tsx
│   │   ├── TourGrid.tsx
│   │   ├── Testimonials.tsx
│   │   ├── GalleryLightbox.tsx
│   │   ├── ItineraryTimeline.tsx
│   │   ├── BookingWidget.tsx
│   │   ├── FilterBar.tsx
│   │   └── CallToAction.tsx
│   ├── cards/                     # Reusable cards
│   │   ├── DestinationCard.tsx
│   │   ├── TourCard.tsx
│   │   ├── BlogCard.tsx
│   │   └── TestimonialCard.tsx
│   ├── forms/                     # Forms
│   │   ├── ContactForm.tsx
│   │   ├── BookingForm.tsx
│   │   └── NewsletterForm.tsx
│   └── common/                    # UI elements
│       ├── Button.tsx
│       ├── Badge.tsx
│       ├── Rating.tsx
│       └── PriceTag.tsx
├── pages/
│   ├── index.tsx                  # Homepage
│   ├── destinations.tsx           # All destinations
│   ├── destinations/[slug].tsx    # Destination detail
│   ├── tours.tsx                  # All tours
│   ├── tours/[slug].tsx           # Tour detail
│   ├── blog.tsx                   # Blog listing
│   ├── blog/[slug].tsx            # Blog detail
│   ├── about.tsx                  # About page
│   ├── contact.tsx                # Contact page
│   ├── 404.tsx                    # 404 page
│   └── 500.tsx                    # 500 page
├── styles/
│   ├── globals.css
│   ├── variables.css              # CSS variables (colors, spacing)
│   └── animations.css             # Smooth animations
├── lib/
│   ├── utils.ts
│   ├── api.ts                     # Data fetching
│   ├── sanity.ts                  # Optional CMS integration
│   └── constants.ts
├── public/
│   ├── images/
│   │   ├── destinations/
│   │   ├── tours/
│   │   └── team/
│   ├── icons/
│   └── logo.svg
├── types/
│   ├── index.ts
│   ├── destination.ts
│   ├── tour.ts
│   └── blog.ts
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── next.config.js
└── README.md
```

## 8 Pages Structure

1. **Homepage** - Hero, Featured Destinations, Popular Tours, Why Choose Us, Testimonials, Newsletter
2. **Destinations** - Browse all, Filters, Grid view, Advanced search
3. **Destination Detail** - Hero image, Overview, Photo gallery, Highlights, Best time to visit, Related destinations
4. **Tours** - All packages, Filter by price/duration/destination, Booking CTA
5. **Tour Detail** - Full itinerary (day-by-day), Includes/Excludes, Pricing, Reviews, Gallery, Book now
6. **Blog** - Travel articles, Featured post, Categories, Search
7. **About** - Company story, Team, Mission, Awards, Timeline
8. **Contact** - Form, Map, Travel tips section, FAQ

