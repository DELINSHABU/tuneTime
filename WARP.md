# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

**TuneTime** is a music education platform connecting students with music instructors for classes. The platform supports both student and teacher roles with distinct user experiences.

## Current State

This is an early-stage project containing UI/UX design mockups in HTML with TailwindCSS. No backend or production-ready frontend framework has been implemented yet.

## Design System

All designs use a consistent dark-mode theme with the following color palette:

- **Primary**: `#1D3557` (Deep Blue)
- **Secondary**: `#E63946` (Coral) - used for CTAs and notifications
- **Accent Light**: `#A8DADC` (Light Blue-Gray)
- **Accent Dark**: `#457B9D` (Dark Gray)
- **Background Dark**: `#101022`
- **Card Dark**: `#19192C`
- **Text Dark**: `#F1FAEE`
- **Text Subtle Dark**: `#A8DADC`

Typography: **Manrope** font family (weights: 400, 500, 700, 800)

Icons: Material Symbols Outlined

## Architecture

### Design Mockups Structure

All UI mockups are in the `Designs/` directory, organized by user flow:

**Student Views:**
- `LoginPage/` - Initial landing and authentication
- `studentDashboard/` - Main dashboard with practice tracking
- `studentDashboard(Intructors)/` - Browse and search instructors
- `studentDashboard(TeacherProfile)/` - View instructor details
- `studentDashboard(TeacherBook)/` - Book lessons with instructors
- `studentDashboard(Messages)/` - Student messaging interface

**Teacher Views:**
- `teacherDashboard/` - Teacher main dashboard
- `teacherDashboard(Schedule)/` - Manage teaching schedule
- `teacherDashboard(Chat)/` - One-on-one chat with students
- `teacherDashboard(Messages)/` - Teacher messaging interface
- `teacherDashboard(Students)/` - View and manage student roster

Each subdirectory contains:
- `.html` file - TailwindCSS mockup using CDN
- `.png` file - Screenshot of the design

### Key Features Across Designs

**Student Features:**
- Practice streak tracking with weekly bar chart visualization
- Upcoming class schedule with instructor photos
- Recent messages from instructors with unread indicators
- Shared resources (PDFs, videos) from instructors
- Fixed bottom navigation: Dashboard, Instructors, Messages, Library

**Teacher Features:**
- Daily schedule with online/in-person indicators
- Booking request management (accept/decline)
- Unread message notifications with badges
- Fixed bottom navigation: Dashboard, Schedule, Messages, Students

### Design Patterns

- **Fixed Header**: Brand name (TuneTime) with profile button
- **Fixed Bottom Nav**: 4-item navigation bar with icons and labels (80px height)
- **Card Pattern**: Dark cards (`#19192C`) with rounded corners on dark background
- **Message Items**: Profile picture (48px), name, preview text, timestamp, unread dot
- **CTA Buttons**: Coral secondary color for primary actions, full-width rounded buttons

## Development Guidelines

### When Implementing the Backend

The platform requires a dual-role system with separate experiences:
- User authentication with role selection (student/teacher)
- Student-teacher relationship management
- Scheduling system supporting online and in-person sessions
- Messaging between students and teachers
- Resource sharing (PDFs, videos, etc.)
- Progress tracking for students (practice streaks, total hours)

### When Converting to a Frontend Framework

Preserve the design system:
- Set up TailwindCSS with the custom color palette in config
- Configure Manrope font and Material Symbols icons
- Maintain the responsive mobile-first design (the mockups are mobile-sized)
- Extract reusable components: navigation bars, message items, class cards, booking requests
- Implement dark mode as the default theme

### File Organization Recommendations

Keep the `Designs/` folder as reference material when building the actual application. The mockups serve as the source of truth for UI/UX decisions.
