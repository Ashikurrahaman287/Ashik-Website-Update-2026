# Design Guidelines for Ashikur Rahaman Portfolio Website

## Design Approach
**Institutional Light Portfolio** - A sophisticated, single-page portfolio that projects clarity and authority through a restrained alabaster and midnight navy palette.

## Core Visual Identity

### Color Palette
- **Background:** Soft alabaster (#F8FAFC)
- **Card / Surface:** Pure white (#FFFFFF)
- **Primary Text:** Midnight navy (#0F172A)
- **Secondary Text:** Slate gray (#475569)
- **Primary Accent:** Royal navy (#1E3A8A)
- **Border / Divider:** Light mist (#E2E8F0)

### Typography
- **Primary Font:** Inter or Poppins (clean, modern sans-serif)
- **Code/Technical:** Source Code Pro for technical elements
- **Hierarchy:** 
  - Hero headline: 3xl-4xl, bold, gradient text effect
  - Section titles: 2xl-3xl, semi-bold
  - Body text: base-lg, regular weight, increased line-height for readability
  - Stats/Numbers: 4xl-5xl, bold with animated counters

## Layout System

### Spacing Framework
- **Section Padding:** py-20 to py-24 for desktop, py-12 to py-14 for mobile
- **Container Max-Width:** max-w-7xl with px-6 to px-8
- **Element Spacing:** Consistent use of gap-4 to gap-6 for card grids and gap-8 to gap-12 for larger groupings
- **Component Padding:** p-5 to p-7 for cards and containers

### Navigation
- Sticky navigation bar with smooth scroll anchors
- Glass-morphism effect (backdrop-blur with semi-transparent background)
- Links to: About, Experience, Skills, Ventures, Testimonials, Contact
- Mobile: Hamburger menu with slide-in panel

## Premium Animation Strategy

### Background Animations
- **Hero Section:** Animated blockchain network visualization with interconnected nodes and flowing data streams (subtle, slow-moving particles)
- **Particle System:** Floating particles throughout the page suggesting digital networks and AI processing
- **Gradient Flow:** Animated gradient backgrounds that shift subtly on key sections

### Scroll-Triggered Animations
- **Staggered Fade-Ins:** Elements appear with 100ms delays between items
- **Slide-Ins:** Alternating left/right slides for timeline entries
- **Progress Timeline:** Professional experience timeline builds progressively as user scrolls
- **Parallax Effects:** Background elements move at different speeds than foreground

### Interactive Elements
- **Card Hover:** Subtle royal-navy border and slight elevation (transform scale 1.02)
- **Button Hover:** Pulse animation, gradient shift, smooth color transitions
- **Skill Cards:** Flip animation on hover revealing additional details or metrics
- **Stats Counters:** Animated number counting from 0 to target value on scroll into view

## Section-Specific Design

### Hero Section
- Full viewport height with blockchain network animation background
- Centered content with professional headshot (circular frame with glowing border)
- Large headline with gradient text effect
- Animated typing effect for title/role
- Two prominent CTAs with glass-morphism backgrounds
- Animated stats counters below (10+ Years, $115M+ VC, 20M+ Users)

### Testimonials Section
- **Layout:** Grid with 2-3 columns (responsive to single column on mobile)
- **Cards:** Clean white surfaces with subtle light-mist borders
- **Content Structure per card:**
  - Large opening quotation mark (royal navy)
  - Testimonial quote text (italicized, readable size)
  - Person name (bold, midnight navy)
  - No images (text-only design with elegant spacing)
- **People to Feature:**
  - Anndy Lian
  - Zennir Zheng
  - Aurora Zhou
  - Rosa Wong
  - Yvonne Wong
- **Animation:** Staggered fade-in on scroll, gentle hover lift effect

### Skills & Expertise
- Two-column grid layout with animated cards
- Icon integration for each skill category
- Hover effect reveals proficiency level with animated progress bars
- Blockchain/tech icons with subtle pulse animation

### Leadership & Ventures
- Large impressive cards with company logos
- Each card features gradient border animation on hover
- Company logo with glow effect
- Metrics displayed with animated counters
- Staggered reveal on scroll

### Professional Timeline
- Vertical timeline design with animated line that extends on scroll
- Alternating left/right card placement
- Each entry expands on click to show full achievements
- Date markers with glowing dots connected by animated line
- Progress indicator showing current scroll position

### Trusted By Section
- Infinite horizontal scroll animation (smooth, continuous loop)
- Company logos with grayscale filter, color on hover
- No user interaction needed for scrolling

### Contact Section
- Two-column layout: Contact form + Contact information
- Form fields with floating labels and glass-morphism styling
- Animated send button with ripple effect
- Social icons with hover animations

## Component Library

### Cards
- White surface with subtle translucency where appropriate
- Subtle border with gradient on hover
- Rounded corners (rounded-xl)
- Padding: p-6 to p-8
- Shadow: Soft, subtle elevation on hover

### Buttons
- **Primary:** Royal navy with white text
- **Secondary:** Border-only with royal navy border and midnight navy text
- **States:** Smooth transitions (duration-300), scale on hover (1.05)
- Backdrop blur (backdrop-blur-sm) when placed on images/backgrounds

### Icons
- Use Heroicons for UI elements
- Custom blockchain/network icons where needed (animated SVG)
- Size: Consistent use of w-6 h-6 for standard icons, w-12 h-12 for feature icons

## Responsive Behavior
- Desktop (1024px+): Full multi-column layouts, all animations active
- Tablet (768px): Two-column grids, reduced animation complexity
- Mobile (< 768px): Single column stacks, simplified animations, optimized touch targets

## Images
**Hero Section:** Professional headshot of Ashikur Rahaman - circular frame (200-250px diameter) with animated glowing border effect, centered above the headline

**No images needed for testimonials** - Text-only design creates premium, minimal aesthetic