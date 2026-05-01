# Hero Section Image Carousel Setup Guide

## Overview

The Hero section now features an automatic image carousel on the right side with:
- ✅ 4 rotating images
- ✅ Auto-scroll every 5 seconds
- ✅ Blur effect on top and bottom edges
- ✅ Manual navigation with dots and arrows
- ✅ Smooth fade transitions
- ✅ Responsive design

## File Structure

```
public/
└── assets/
    └── images/
        ├── image1.jpg
        ├── image2.jpg
        ├── image3.jpg
        └── image4.jpg
```

## Setup Instructions

### Step 1: Add Your Images

1. Navigate to `public/assets/images/` folder
2. Add 4 images with these exact names:
   - `image1.jpg`
   - `image2.jpg`
   - `image3.jpg`
   - `image4.jpg`

### Step 2: Image Specifications

**Recommended Dimensions:**
- Width: 600px or more
- Height: 400px or more
- Aspect Ratio: 16:9 (recommended)

**Supported Formats:**
- JPG/JPEG
- PNG
- WebP

**File Size:**
- Keep each image under 500KB
- Optimize for web to ensure fast loading

### Step 3: Image Content Ideas

Consider using images that showcase:
- Your portfolio projects
- Technology stack visuals
- Team/workspace photos
- Product screenshots
- Design mockups
- Client testimonials
- Office/workspace environment

## Features Explained

### Auto-Scroll
- Images automatically change every 5 seconds
- Smooth fade transition between images
- Continuous loop

### Navigation Dots
- Located at the bottom of the carousel
- Click any dot to jump to that image
- Active dot is highlighted in white
- Inactive dots are semi-transparent

### Arrow Buttons
- Left arrow: Previous image
- Right arrow: Next image
- Located on the sides of the carousel
- Hover effect for better UX

### Blur Effect
- Top and bottom edges have a subtle blur overlay
- Creates a professional, polished look
- Prevents text overlap on images

## Customization

### Change Auto-Scroll Speed

Edit `src/components/Hero.tsx` line 18:
```typescript
}, 5000); // Change 5000 to desired milliseconds
```

Examples:
- 3000 = 3 seconds
- 7000 = 7 seconds
- 10000 = 10 seconds

### Adjust Blur Intensity

Edit `src/components/Hero.tsx` lines 95-96:
```typescript
<div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-white/80 to-transparent backdrop-blur-sm z-20"></div>
```

Change `backdrop-blur-sm` to:
- `backdrop-blur-none` = No blur
- `backdrop-blur-md` = Medium blur
- `backdrop-blur-lg` = Strong blur

### Change Image Container Size

Edit `src/components/Hero.tsx` line 88:
```typescript
<div className="relative w-full h-96">
```

Change `h-96` to:
- `h-80` = Smaller
- `h-full` = Full height
- `h-screen` = Full screen height

## Troubleshooting

### Images Not Showing

1. Check file names match exactly:
   - `image1.jpg` (not `Image1.jpg` or `image1.JPG`)
   - Case-sensitive on Linux/Mac

2. Verify file path:
   - Files should be in `public/assets/images/`
   - Not in `src/assets/images/`

3. Check file format:
   - Ensure files are actual image files
   - Not corrupted or invalid format

### Images Loading Slowly

1. Optimize image size:
   - Reduce dimensions to 600x400px
   - Compress using tools like TinyPNG

2. Use modern formats:
   - WebP format is smaller than JPG
   - PNG for images with transparency

### Carousel Not Auto-Scrolling

1. Check browser console for errors
2. Verify `useEffect` hook is working
3. Check if interval is being cleared properly

## Performance Tips

1. **Optimize Images:**
   - Use online tools: TinyPNG, ImageOptim
   - Compress before uploading
   - Target 100-200KB per image

2. **Use Modern Formats:**
   - WebP: Best compression
   - JPG: Good for photos
   - PNG: For graphics with transparency

3. **Lazy Loading:**
   - Images load as needed
   - Improves initial page load

## Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Full support

## Next Steps

1. Add your 4 images to `public/assets/images/`
2. Run `npm run dev` to test
3. Adjust timing and blur as needed
4. Deploy to production

## Questions?

Refer to the component code in `src/components/Hero.tsx` for detailed implementation.
