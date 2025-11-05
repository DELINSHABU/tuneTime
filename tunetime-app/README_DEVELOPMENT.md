# TuneTime - Development Guide

## 🎵 Project Overview

TuneTime is a Next.js-based music teacher booking platform with beautiful animations powered by Framer Motion and modern UI components from shadcn/ui.

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit `http://localhost:3000` to see the application.

## 📁 Project Structure

```
tunetime-app/
├── app/
│   ├── api/                    # Next.js API routes
│   │   ├── users/             # User data endpoint
│   │   ├── classes/           # Class listings endpoint
│   │   ├── bookings/          # Bookings endpoint
│   │   └── messages/          # Messages endpoint
│   ├── student/               # Student-facing pages
│   │   ├── dashboard/         # ✅ COMPLETED
│   │   ├── instructors/       # TODO
│   │   ├── messages/          # TODO
│   │   ├── teacher-profile/   # TODO
│   │   ├── book-class/        # TODO
│   │   └── library/           # TODO
│   ├── teacher/               # Teacher-facing pages
│   │   ├── dashboard/         # TODO
│   │   ├── schedule/          # TODO
│   │   ├── messages/          # TODO
│   │   ├── chat/              # TODO
│   │   └── students/          # TODO
│   ├── page.tsx              # ✅ Login/Landing Page
│   ├── layout.tsx            # Root layout with Manrope font
│   └── globals.css           # TuneTime custom colors
├── components/
│   ├── ui/                    # shadcn/ui components
│   ├── animations/            # Animation wrappers
│   │   ├── PageTransition.tsx
│   │   └── AnimatedCard.tsx
│   └── shared/                # Shared components
│       ├── Header.tsx
│       └── BottomNav.tsx
└── JsonDatabase/              # Mock data (JSON files)
    ├── users.json
    ├── classes.json
    ├── bookings.json
    └── messages.json
```

## 🎨 Design System

### Colors
```css
Primary: #1D3557 (Deep Blue)
Secondary: #E63946 (Coral - for CTAs)
Accent Light: #A8DADC (Light Blue-Gray)
Accent Dark: #457B9D (Dark Gray)
Background Dark: #101022
Card Dark: #19192C
Text Dark: #F1FAEE
Text Subtle: #A8DADC
```

### Typography
- **Font**: Manrope (400, 500, 700, 800)
- Imported via Next.js Google Fonts

### Icons
- **Library**: lucide-react
- Common icons: Music, GraduationCap, Presentation, Home, Users, MessageCircle, etc.

## 🎬 Animation Patterns

### 1. Page Transitions
```tsx
import { PageTransition } from '@/components/animations/PageTransition';

<PageTransition>
  {/* Your page content */}
</PageTransition>
```

### 2. Animated Cards
```tsx
import { AnimatedCard } from '@/components/animations/AnimatedCard';

<AnimatedCard delay={0.2} hover={true}>
  {/* Card content */}
</AnimatedCard>
```

### 3. Common Framer Motion Patterns

**Fade in from bottom:**
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4, delay: 0.1 }}
>
```

**Hover scale:**
```tsx
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
```

**Staggered children:**
```tsx
{items.map((item, index) => (
  <motion.div
    key={index}
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.1 }}
  >
))}
```

**Infinite animations:**
```tsx
<motion.div
  animate={{ rotate: [0, 10, -10, 0] }}
  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
>
```

## 📄 Creating New Pages

### Student Pages Template

```tsx
'use client';

import { motion } from 'framer-motion';
import { Header } from '@/components/shared/Header';
import { BottomNav } from '@/components/shared/BottomNav';
import { PageTransition } from '@/components/animations/PageTransition';
import { AnimatedCard } from '@/components/animations/AnimatedCard';

export default function StudentPageName() {
  return (
    <PageTransition className="flex h-auto min-h-screen w-full flex-col bg-[#101022] pb-24">
      <Header userName="Alex" userPhoto="..." />
      
      <div className="px-4 pt-5 pb-3">
        {/* Your content here */}
      </div>

      <BottomNav role="student" />
    </PageTransition>
  );
}
```

### Teacher Pages Template

```tsx
'use client';

import { motion } from 'framer-motion';
import { Header } from '@/components/shared/Header';
import { BottomNav } from '@/components/shared/BottomNav';
import { PageTransition } from '@/components/animations/PageTransition';

export default function TeacherPageName() {
  return (
    <PageTransition className="flex h-auto min-h-screen w-full flex-col bg-[#101022] pb-24">
      <Header userName="Sarah" userPhoto="..." />
      
      <div className="px-4 pt-5 pb-3">
        {/* Your content here */}
      </div>

      <BottomNav role="teacher" />
    </PageTransition>
  );
}
```

## 📋 TODO: Remaining Pages

### Student Pages
1. **Instructors** (`app/student/instructors/page.tsx`)
   - Search bar with filters
   - Teacher cards grid
   - Filter by instrument, location, price
   - Animated teacher cards with hover effects

2. **Messages** (`app/student/messages/page.tsx`)
   - List of conversations
   - Unread message indicators
   - Message preview cards

3. **Teacher Profile** (`app/student/teacher-profile/[id]/page.tsx`)
   - Teacher bio and photo
   - Class listings
   - Ratings and reviews
   - Book button

4. **Book Class** (`app/student/book-class/[id]/page.tsx`)
   - Class details
   - Available time slots
   - Booking confirmation

5. **Library** (`app/student/library/page.tsx`)
   - All shared resources
   - Filter by type (PDF, video, etc.)
   - Download functionality

### Teacher Pages
1. **Dashboard** (`app/teacher/dashboard/page.tsx`)
   - Today's schedule
   - Booking requests
   - Unread messages
   - Quick stats

2. **Schedule** (`app/teacher/schedule/page.tsx`)
   - Calendar view
   - Availability management
   - Upcoming classes

3. **Messages** (`app/teacher/messages/page.tsx`)
   - Student conversations
   - Unread indicators
   - Message list

4. **Chat** (`app/teacher/chat/[id]/page.tsx`)
   - One-on-one chat
   - File sharing UI
   - Location sharing

5. **Students** (`app/teacher/students/page.tsx`)
   - Student roster
   - Student profiles
   - Class history

## 🔌 Fetching Data from APIs

### Example: Fetch Teachers
```tsx
'use client';

import { useEffect, useState } from 'react';

export default function InstructorsPage() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/users?role=teacher')
      .then(res => res.json())
      .then(data => {
        setTeachers(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    // Render teachers...
  );
}
```

### Available API Endpoints
- `GET /api/users?role=student|teacher|admin&id=user_1`
- `GET /api/classes?teacherId=user_2&instrument=piano&id=class_1`
- `GET /api/bookings?studentId=user_1&teacherId=user_2&status=confirmed`
- `GET /api/messages?userId=user_1&chatId=user_1_user_2`

## 🎯 Animation Best Practices

1. **Stagger delays** for lists (0.1s increments)
2. **Spring animations** for interactive elements
3. **Ease-out** for page transitions
4. **Keep durations short** (0.3-0.6s)
5. **Use layoutId** for shared element transitions
6. **Add whileHover** to interactive cards
7. **Include loading states** with skeleton animations

## 🎨 Common Components

### Button Variants
```tsx
// Primary CTA
<Button className="bg-[#E63946] hover:bg-[#E63946]/90">

// Secondary
<Button variant="outline" className="border-[#457B9D]">

// Ghost
<Button variant="ghost" className="text-[#A8DADC]">
```

### Card Pattern
```tsx
<AnimatedCard className="bg-[#19192C] border-0 shadow-sm p-4">
  {/* Content */}
</AnimatedCard>
```

### Message Item Pattern
```tsx
<div className="flex items-center gap-4 bg-[#19192C] rounded-xl p-3">
  <Avatar className="h-12 w-12" />
  <div className="flex-grow">
    <p className="text-[#F1FAEE] font-bold">{name}</p>
    <p className="text-[#A8DADC] text-sm">{message}</p>
  </div>
  <div className="text-xs text-[#A8DADC]">{time}</div>
  {unread && <div className="w-2 h-2 rounded-full bg-[#E63946]" />}
</div>
```

## 🚢 Deployment

```bash
# Build the project
npm run build

# Test production build locally
npm start

# Deploy to Vercel (recommended)
vercel deploy
```

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [Lucide Icons](https://lucide.dev/)
- [TailwindCSS Docs](https://tailwindcss.com/docs)

## 🎯 Next Steps

1. Complete remaining student pages (5 pages)
2. Complete remaining teacher pages (5 pages)
3. Add admin panel pages
4. Implement authentication flow
5. Connect to real backend (Firebase/Supabase)
6. Add more sophisticated animations
7. Implement real-time messaging
8. Add payment integration

---

**Happy Coding! 🎵**
