# Hero Section Layout Guide

## Visual Layout

```
┌─────────────────────────────────────────────────────────────────┐
│                         HERO SECTION                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  LEFT SIDE (50%)              │      RIGHT SIDE (50%)            │
│  ─────────────────────────    │    ─────────────────────────    │
│                               │                                   │
│  ┌─────────────────────────┐  │  ┌──────────────────────────┐   │
│  │ Welcome Badge           │  │  │                          │   │
│  └─────────────────────────┘  │  │   IMAGE CAROUSEL         │   │
│                               │  │   (Auto-scrolling)       │   │
│  ┌─────────────────────────┐  │  │                          │   │
│  │ Main Headline           │  │  │  ┌────────────────────┐  │   │
│  │ "Transforming Ideas     │  │  │  │   Image 1/2/3/4    │  │   │
│  │  Into Scalable Digital  │  │  │  │   (Fading)         │  │   │
│  │  Solutions"             │  │  │  │                    │  │   │
│  └─────────────────────────┘  │  │  └────────────────────┘  │   │
│                               │  │                          │   │
│  ┌─────────────────────────┐  │  │  ┌──────────────────────┐ │   │
│  │ Subtitle Paragraph      │  │  │  │ ← Prev  ● ● ● ●  Next→ │   │
│  │ "Full-stack software    │  │  │  │ (Navigation Controls)  │   │
│  │  engineer and founder   │  │  │  └──────────────────────┘ │   │
│  │  crafting..."           │  │  │                          │   │
│  └─────────────────────────┘  │  │  Blur Effect (Top)       │   │
│                               │  │  Blur Effect (Bottom)    │   │
│  ┌─────────────────────────┐  │  └──────────────────────────┘   │
│  │ CTA Buttons             │  │                                   │
│  │ [Start Project] [View]  │  │                                   │
│  └─────────────────────────┘  │                                   │
│                               │                                   │
│  ┌─────────────────────────┐  │                                   │
│  │ Stats                   │  │                                   │
│  │ 1.5+ Years | 6+ Projects│  │                                   │
│  │ 100% Satisfaction       │  │                                   │
│  └─────────────────────────┘  │                                   │
│                               │                                   │
└─────────────────────────────────────────────────────────────────┘
```

## Image Carousel Details

```
┌──────────────────────────────────────────┐
│  BLUR OVERLAY (Top)                      │
│  ─────────────────────────────────────── │
│                                          │
│  ┌────────────────────────────────────┐  │
│  │                                    │  │
│  │      CURRENT IMAGE DISPLAY         │  │
│  │      (Smooth Fade Transition)      │  │
│  │                                    │  │
│  │      Auto-scrolls every 5 sec      │  │
│  │                                    │  │
│  └────────────────────────────────────┘  │
│                                          │
│  ┌────────────────────────────────────┐  │
│  │  ← Prev   ● ● ● ●   Next →        │  │
│  │  (Arrows) (Dots)   (Arrows)        │  │
│  └────────────────────────────────────┘  │
│                                          │
│  BLUR OVERLAY (Bottom)                   │
│  ─────────────────────────────────────── │
└──────────────────────────────────────────┘
```

## Image Carousel States

### State 1: Image 1 Active
```
┌──────────────────────────────────────┐
│  Image 1 (Opacity: 100%)             │
│  ● (Active - White)                  │
│  ○ ○ ○ (Inactive - Semi-transparent) │
└──────────────────────────────────────┘
```

### State 2: Transitioning to Image 2
```
┌──────────────────────────────────────┐
│  Image 1 (Opacity: 50%)              │
│  Image 2 (Opacity: 50%)              │
│  (Smooth 1-second fade)              │
└──────────────────────────────────────┘
```

### State 3: Image 2 Active
```
┌──────────────────────────────────────┐
│  Image 2 (Opacity: 100%)             │
│  ○ ● ○ ○ (Active - White)            │
│  (Inactive - Semi-transparent)       │
└──────────────────────────────────────┘
```

## Blur Effect Visualization

```
WITHOUT BLUR:
┌──────────────────────────────────┐
│ Image content visible at edges   │
│ Can overlap with text            │
│ Less polished appearance         │
└──────────────────────────────────┘

WITH BLUR:
┌──────────────────────────────────┐
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │ ← Blur gradient
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│                                  │
│  Image content clearly visible   │
│  No overlap with text            │
│  Professional appearance         │
│                                  │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │ ← Blur gradient
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
└──────────────────────────────────┘
```

## Navigation Controls

### Dots (Bottom Center)
```
● ● ● ●
│ │ │ └─ Image 4
│ │ └─── Image 3
│ └───── Image 2
└─────── Image 1 (Active - Larger, White)

Click any dot to jump to that image
```

### Arrows (Left & Right)
```
← Image Container →

Left Arrow:  Shows previous image
Right Arrow: Shows next image
Hover:       Scale up effect
```

## Responsive Behavior

### Desktop (md breakpoint and up)
```
┌─────────────────────────────────────┐
│  LEFT (50%)  │  RIGHT (50%)         │
│  Content     │  Image Carousel      │
│              │  (Fully Visible)     │
└─────────────────────────────────────┘
```

### Tablet (sm to md)
```
┌─────────────────────────────────────┐
│  LEFT (50%)  │  RIGHT (50%)         │
│  Content     │  Image Carousel      │
│  (Smaller)   │  (Scaled Down)       │
└─────────────────────────────────────┘
```

### Mobile (below sm)
```
┌─────────────────────────────────────┐
│  Content (Full Width)               │
│  (Image Carousel Hidden)            │
└─────────────────────────────────────┘
```

## Animation Timeline

```
Time: 0s
├─ Image 1 visible (opacity: 100%)
├─ Dots: ● ○ ○ ○
└─ Auto-scroll timer starts

Time: 5s
├─ Fade transition begins
├─ Image 1 opacity: 100% → 0%
├─ Image 2 opacity: 0% → 100%
└─ Duration: 1 second

Time: 6s
├─ Image 2 fully visible (opacity: 100%)
├─ Dots: ○ ● ○ ○
└─ Auto-scroll timer resets

Time: 10s
├─ Fade transition begins
├─ Image 2 opacity: 100% → 0%
├─ Image 3 opacity: 0% → 100%
└─ Duration: 1 second

... (continues in loop)
```

## File Organization

```
public/
└── assets/
    └── images/
        ├── image1.jpg  ← Portfolio image 1
        ├── image2.jpg  ← Portfolio image 2
        ├── image3.jpg  ← Portfolio image 3
        └── image4.jpg  ← Portfolio image 4

src/
├── components/
│   └── Hero.tsx  ← Carousel component
└── index.css     ← Animation styles
```

## Component Props Flow

```
Hero Component
├── State: currentImageIndex (0-3)
├── State: images array (4 paths)
├── Effect: Auto-scroll interval (5s)
├── Handlers:
│   ├── Previous button
│   ├── Next button
│   └── Dot click handlers
└── Render:
    ├── Left content
    └── Right carousel
        ├── Image container
        ├── Blur overlays
        ├── Navigation dots
        └── Arrow buttons
```

## Interaction Flow

```
User Loads Page
    ↓
Hero Section Renders
    ↓
Image 1 Displays
    ↓
Auto-scroll Timer Starts (5s)
    ↓
┌─────────────────────────────────┐
│ User Action?                    │
├─────────────────────────────────┤
│ ├─ Click Dot → Jump to image    │
│ ├─ Click Arrow → Next/Prev      │
│ └─ Wait → Auto-scroll triggers  │
└─────────────────────────────────┘
    ↓
Fade Transition (1s)
    ↓
Next Image Displays
    ↓
Timer Resets
    ↓
Loop Continues...
```

## CSS Classes Used

```
Tailwind Classes:
├── relative, absolute, inset-0
├── w-full, h-full, h-96
├── rounded-2xl, overflow-hidden
├── shadow-2xl, border
├── opacity-0, opacity-100
├── transition-opacity, duration-1000
├── bg-gradient-to-b, backdrop-blur-sm
├── flex, gap-2, z-20, z-30, z-40
├── hover:bg-blue-700, hover:scale-110
└── transform, -translate-x-1/2, -translate-y-1/2

Custom Classes:
├── animate-fade-in-up
├── gradient-text
└── btn-primary, btn-secondary
```

---

This layout provides a professional, modern appearance with smooth interactions and responsive design! 🎨
