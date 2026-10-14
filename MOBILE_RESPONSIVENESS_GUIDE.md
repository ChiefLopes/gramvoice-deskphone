# Mobile Responsiveness Fix Guide

## Current Status
✅ Fixed: How it works, Steps sections  
❌ Still Fixed Widths: Testimonials (partial), Pricing CTA, Blog, CTA with Stars

## Sections That Need Fixing

### 1. Testimonials Section (Line ~880-1060)

**Problem**: Stats cards row still has `width: '803px'` and individual cards have `width: '386.5px'`

**Fix Needed**:
```tsx
{/* Stats Cards Row - REPLACE */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-[30px] w-full">

{/* Individual Stat Cards - REMOVE fixed width, use responsive */}
<div className="relative w-full rounded-2xl lg:rounded-[24px] p-6 sm:p-8" style={{ minHeight: '216px', backgroundColor: '#0D0D10' }}>

{/* Right Side Image - Make responsive */}
<div className="relative overflow-hidden rounded-2xl lg:rounded-[24px] w-full lg:flex-1" style={{ minHeight: '400px', height: '688px', border: '0.5px solid rgba(255, 255, 255, 0.1)' }}>
```

Also, the review card content needs mobile/desktop versions like we did for "How it works".

### 2. Pricing CTA Section (Line ~1062-1150)

**Problem**: Fixed widths `1528px`, `690px`, `1269px` causing overflow

**Fix Needed**:
```tsx
{/* Outer Container */}
<div className="mx-auto w-full max-w-[1728px] px-4 sm:px-6 lg:px-[100px]">

{/* Inner Card */}
<div className="relative w-full max-w-[1528px] mx-auto rounded-2xl lg:rounded-[24px]" style={{ minHeight: '600px', backgroundColor: '#0D0D10', overflow: 'hidden' }}>

{/* Text Content - Make responsive with mobile version */}
<div className="px-6 sm:px-8 lg:px-0 lg:absolute w-full lg:w-auto" style={{ maxWidth: '100%', top: 'auto', left: 'auto' }}>
  {/* Desktop Version */}
  <div className="hidden lg:block absolute" style={{ width: '690px', top: '100px', left: '418px' }}>
    <h2>Get a Business deskphone for as low as ₦25,000.00/month</h2>
  </div>
  
  {/* Mobile Version */}
  <div className="lg:hidden py-8">
    <h2 className="text-2xl sm:text-3xl">Get a Business deskphone for as low as ₦25,000.00/month</h2>
  </div>
</div>

{/* Image - Make responsive */}
<div className="relative w-full lg:w-auto h-[300px] sm:h-[400px] lg:h-[570px]">
```

### 3. Blog Section (Line ~1153-1350)

**Problem**: Fixed widths `1531.92px`, `1530px`, `476px` for blog grid

**Fix Needed**:
```tsx
{/* Container */}
<div className="mx-auto flex flex-col w-full max-w-[1728px] px-4 sm:px-6 lg:px-[99px]" style={{ gap: '50px' }}>

{/* Header */}
<div className="flex flex-col sm:flex-row items-start justify-between w-full gap-6">
  <div className="flex-1">
    <h2 className="text-white text-3xl sm:text-4xl lg:text-[52px]">Recent blog updates</h2>
    <p className="text-white/70 mt-3 text-sm sm:text-base">...</p>
  </div>
  <Link href="/blogs">
    <motion.button className="...">See All Blogs</motion.button>
  </Link>
</div>

{/* Blog Grid - REPLACE flex with grid */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-[51px] w-full">
  {/* Blog Post Card - Make responsive */}
  <div className="relative w-full" style={{ minHeight: '476px' }}>
    {/* Image */}
    <div className="relative w-full overflow-hidden rounded-xl" style={{ height: '314px' }}>
      <Image src="/blog1.png" fill className="object-cover" />
    </div>
    
    {/* Date Tag */}
    <div className="flex items-center gap-1 mt-4" style={{ ...styling }}>
      <Calendar className="h-3 w-3" />
      <span>Oct 10, 2026</span>
    </div>
    
    {/* Title */}
    <h3 className="text-white mt-3 text-lg sm:text-xl">...</h3>
  </div>
</div>
```

### 4. CTA Section (Line ~1352-1500)

**Problem**: Fixed widths `1737px`, `582.2px`, `648px` causing overflow

**Fix Needed**:
```tsx
<section className="relative w-full overflow-hidden py-12 sm:py-16" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', marginTop: '96px' }}>
  {/* Background & Stars - Keep as is */}
  
  {/* Content Container */}
  <div className="relative h-full flex items-center justify-center px-4 sm:px-6">
    <div className="relative w-full max-w-[1737px] mx-auto py-12 sm:py-16">
      {/* Desktop Version */}
      <div className="hidden lg:block">
        {/* Keep existing absolute positioning for desktop */}
      </div>
      
      {/* Mobile Version */}
      <div className="lg:hidden flex flex-col items-center text-center gap-6">
        <h2 className="text-white text-3xl sm:text-4xl">Ready for your business phone line?</h2>
        <p className="text-white/80 text-sm sm:text-base max-w-[648px]">Get your Nigerian number...</p>
        
        <Link href="/register">
          <motion.button className="bg-[#FF9C4B] text-white px-8 py-4 rounded-lg">
            Get Started Now
          </motion.button>
        </Link>
        
        {/* List Items - Stack on mobile */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF9C4B]" />
            <span className="text-white text-sm">Nigerian Business Number</span>
          </div>
          {/* Repeat for other items */}
        </div>
      </div>
    </div>
  </div>
</section>
```

## Pattern to Follow

For every section with fixed widths:

1. **Container**: `w-full max-w-[desktop-width] px-4 sm:px-6 lg:px-[desktop-padding]`
2. **Grid Layouts**: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`
3. **Cards**: Remove fixed `width`, use `w-full`
4. **Text**: `text-sm sm:text-base lg:text-[desktop-size]`
5. **Dual Versions**: Use `hidden lg:block` and `lg:hidden` for desktop/mobile versions

## Quick Fix Strategy

Since the file is too large to fix iteratively:

1. Open `/app/page.tsx`
2. Search for each section name
3. Apply the patterns above
4. Test on mobile viewport (375px, 768px, 1024px+)

The key is replacing ALL fixed pixel widths with responsive alternatives while keeping desktop layout intact.
