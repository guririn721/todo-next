# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A simple ToDo list application built with Next.js 16, TypeScript, and Tailwind CSS v3. This is a single-page application using the Next.js App Router with client-side state management.

## Development Commands

```bash
# Start development server (runs on http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm lint
```

## Requirements

- Node.js 18.x or higher (20.9.0+ recommended for Next.js 16)
- npm

## Architecture

### Application Structure

This is a minimal Next.js App Router application with all UI logic contained in a single client component:

- **app/page.tsx**: Main ToDo list component (client-side)
  - Single-component architecture with all state and logic
  - Uses React hooks (`useState`) for local state management
  - No external state management library
  - All data stored in memory (no persistence)

- **app/layout.tsx**: Root layout wrapper
  - Sets Japanese locale (`lang="ja"`)
  - Imports global styles
  - Provides metadata

- **app/globals.css**: Tailwind CSS directives

### ToDo Data Model

```typescript
type Todo = {
  id: number;        // Timestamp-based unique ID
  text: string;      // Task description
  completed: boolean; // Completion status
  dueDate?: string;  // Optional due date (ISO date string)
}
```

### Due Date Status Logic

The application categorizes tasks based on due dates:
- **overdue**: Past the due date (red border/text)
- **today**: Due date is today (orange border/text)
- **soon**: Due within 3 days (yellow border/text)
- **normal**: Due date is more than 3 days away (gray text)

Status indicators are disabled for completed tasks.

### Styling

- Uses Tailwind CSS v3 (not v4 - v4 has breaking changes in PostCSS configuration)
- Responsive design with mobile-first approach
- Color-coded visual feedback for due date urgency
- All styling is inline via Tailwind utility classes

## Important Notes

- **No data persistence**: All todos are stored in component state and lost on refresh
- **Client-side only**: The main page component uses `"use client"` directive
- **Tailwind version**: Must use v3.x, not v4.x (different configuration format)
- **Simple architecture**: Intentionally kept simple with no complex state management or routing
