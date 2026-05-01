# 📸 Local Images Setup - Using Your Own Images

## ✅ WHAT'S BEEN UPDATED

The Hero component now uses **your local images** from `src/assets/images/` instead of Unsplash!

---

## 📁 IMAGE PATH

Your images should be located at:
```
src/assets/images/
├── image1.jpg
├── image2.jpg
├── image3.jpg
└── image4.jpg
```

---

## 🚀 QUICK START

### Step 1: Verify Your Images
Make sure you have 4 images in `src/assets/images/`:
- `image1.jpg`
- `image2.jpg`
- `image3.jpg`
- `image4.jpg`

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: View the Carousel
1. Open http://localhost:3000
2. Scroll to Hero section
3. Your images should display in the carousel!

---

## 🖼️ IMAGE SPECIFICATIONS

### Recommended Specs
- **Size**: 600x400px (16:9 ratio)
- **Format**: JPG, PNG, or WebP
- **File Size**: 100-200KB each
- **Quality**: High resolution

### Image Naming
```
✅ Correct:
- image1.jpg
- image2.jpg
- image3.jpg
- image4.jpg

❌ Incorrect:
- Image1.jpg (capital I)
- image-1.jpg (hyphen)
- image_1.jpg (underscore)
- portfolio1.jpg (wrong name)
```

---

## 🎯 HOW IT WORKS

### Image Loading
The component uses Vite's `import.meta.url` to load images:

```typescript
const images = [
  new URL('../assets/images/image1.jpg', import.meta.url).href,
  new URL('../assets/images/image2.jpg', import.meta.url).href,
  new URL('../assets/images/image3.jpg', import.meta.url).href,
  new URL('../assets/images/image4.jpg', import.meta.url).href,
];
```

This ensures:
- ✅ Images are bundled with your app
- ✅ Works in development and production
- ✅ Proper path resolution
- ✅ No external dependencies

---

## 🔧 CUSTOMIZATION

### Add More Images

Edit `src/components/Hero.tsx` (lines 9-14):

```typescript
const images = [
  new URL('../assets/images/image1.jpg', import.meta.url).href,
  new URL('../assets/images/image2.jpg', import.meta.url).href,
  new URL('../assets/images/image3.jpg', import.meta.url).href,
  new URL('../assets/images/image4.jpg', import.meta.url).href,
  new URL('../assets/images/image5.jpg', import.meta.url).href,  // Add more
];
```

### Change Image Names

If your images have different names:

```typescript
const images = [
  new URL('../assets/images/portfolio-1.jpg', import.meta.url).href,
  new URL('../assets/images/portfolio-2.jpg', import.meta.url).href,
  new URL('../assets/images/portfolio-3.jpg', import.meta.url).href,
  new URL('../assets/images/portfolio-4.jpg', import.meta.url).href,
];
```

### Change Auto-Scroll Speed

Edit line 21:
```typescript
}, 5000); // milliseconds (5000 = 5 seconds)
```

Examples:
- 3000 = 3 seconds
- 5000 = 5 seconds (default)
- 7000 = 7 seconds
- 10000 = 10 seconds

---

## 🎨 CAROUSEL FEATURES

### Auto-Scroll
- ✅ Changes image every 5 seconds
- ✅ Smooth 1-second fade transition
- ✅ Continuous loop

### Manual Navigation
- ✅ Click dots to jump to image
- ✅ Click arrows for previous/next
- ✅ Image counter (1/4, 2/4, etc.)

### Professional Design
- ✅ Rounded corners with shadow
- ✅ Blur effect on top & bottom
- ✅ Gradient buttons
- ✅ Smooth transitions
- ✅ Responsive layout

---

## 📱 RESPONSIVE BEHAVIOR

### Desktop (md breakpoint and up)
- Full carousel visible
- All controls visible
- Professional appearance

### Tablet (sm to md)
- Carousel scales down
- All controls visible

### Mobile (below sm)
- Carousel hidden
- Shows on md breakpoint and up

---

## ✅ TROUBLESHOOTING

### Images Not Showing

**Problem**: Images don't display in carousel

**Solutions**:
1. Check file names (case-sensitive):
   - ✅ `image1.jpg`
   - ❌ `Image1.jpg` or `image1.JPG`

2. Verify file path:
   - ✅ `src/assets/images/`
   - ❌ `src/images/` or `public/images/`

3. Check file format:
   - ✅ JPG, PNG, WebP
   - ❌ GIF, BMP, TIFF

4. Verify files exist:
   - Run `npm run dev`
   - Check browser console for errors
   - Look for 404 errors

### Images Loading Slowly

**Problem**: Carousel takes time to load

**Solutions**:
1. Reduce file size:
   - Compress images (TinyPNG)
   - Reduce dimensions to 600x400px
   - Use WebP format

2. Optimize images:
   - Remove unnecessary metadata
   - Use appropriate quality settings
   - Target 100-200KB per image

### Carousel Not Auto-Scrolling

**Problem**: Images don't auto-scroll

**Solutions**:
1. Check browser console for errors
2. Verify images are loading
3. Try refreshing page
4. Check if interval is set correctly

---

## 🎓 IMAGE OPTIMIZATION

### Using TinyPNG
1. Go to tinypng.com
2. Upload your images
3. Download optimized versions
4. Replace original files

### Using ImageOptim (Mac)
1. Download ImageOptim
2. Drag images to app
3. Optimized images are saved

### Using Squoosh (Online)
1. Go to squoosh.app
2. Upload image
3. Adjust quality and format
4. Download optimized version

---

## 📊 FILE STRUCTURE

```
src/
├── assets/
│   └── images/
│       ├── image1.jpg      ← Your image 1
│       ├── image2.jpg      ← Your image 2
│       ├── image3.jpg      ← Your image 3
│       └── image4.jpg      ← Your image 4
├── components/
│   ├── Hero.tsx            ← Uses your images
│   └── ...
└── ...
```

---

## 🚀 DEPLOYMENT

### Build for Production
```bash
npm run build
```

### What Happens
- Images are bundled with your app
- Optimized for production
- Deployed with your website
- No external dependencies

### Deploy To
- Vercel
- Netlify
- GitHub Pages
- Traditional hosting

---

## ✨ FEATURES

✅ **Your Own Images** - Use local images
✅ **Auto-Scroll** - Every 5 seconds
✅ **Blur Effects** - Professional polish
✅ **Manual Navigation** - Dots + arrows
✅ **Image Counter** - Shows 1/4, 2/4, etc.
✅ **Smooth Transitions** - 1 second fade
✅ **Professional Design** - Shadows, borders, gradients
✅ **Responsive** - Mobile to desktop
✅ **Fast Loading** - Bundled with app
✅ **Production Ready** - Works everywhere

---

## 🎯 NEXT STEPS

1. **Verify Images**
   - Check `src/assets/images/` folder
   - Ensure 4 images are present
   - Verify file names match

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **View the Carousel**
   - Open http://localhost:3000
   - Scroll to Hero section
   - Your images should display!

4. **Test Features**
   - Auto-scroll (5 seconds)
   - Click dots to navigate
   - Click arrows for previous/next
   - Hover over buttons

5. **Customize (Optional)**
   - Change auto-scroll speed
   - Adjust blur intensity
   - Modify button colors
   - Add more images

6. **Deploy**
   - Run `npm run build`
   - Upload to hosting

---

## 📞 SUPPORT

### Common Questions

**Q: Can I use different image names?**
A: Yes, update the image paths in Hero.tsx.

**Q: Can I add more than 4 images?**
A: Yes, add more URLs to the images array.

**Q: What image formats work?**
A: JPG, PNG, and WebP all work.

**Q: How do I optimize images?**
A: Use TinyPNG, ImageOptim, or Squoosh.

**Q: Does it work on mobile?**
A: Yes, but carousel is hidden on small screens.

---

## 🎉 YOU'RE ALL SET!

Your carousel now uses your own images from `src/assets/images/`!

### What You Get:
✅ Your own images
✅ Auto-scrolling carousel
✅ Professional design
✅ Manual navigation
✅ Responsive layout
✅ Production-ready

### Start Now:
```bash
npm run dev
```

---

**Your portfolio is ready to impress!** 🚀✨
