# TaskFlow - Simple Task Tracker App

To help individuals and small teams stay organized and productive with a beautifully simple task management experience.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd taskflow---simple-task-tracker-app
```

2. Install dependencies:
```bash
npm install
# or
bun install
```

3. Set up environment variables (see below)

4. Run the development server:
```bash
npm run dev
# or
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication pages
│   │   ├── login/
│   │   ├── signup/
│   │   └── forgot-password/
│   ├── (dashboard)/       # Protected dashboard pages
│   │   ├── settings/
│   │   └── [features]/
│   ├── api/               # API routes
│   └── page.tsx           # Landing page
├── components/
│   ├── ui/                # Reusable UI components
│   └── layout/            # Layout components
├── lib/                   # Utility functions
├── hooks/                 # Custom React hooks
├── providers/             # Context providers
└── supabase/
    └── migrations/        # Database migrations
```

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Features

- **Task Creation and Management**: Users can create tasks with titles, optional descriptions, and due dates. Tasks can be edited, marked as complete, or deleted. This is the fundamental functionality that enables users to capture and organize their work items in a simple, straightforward manner without unnecessary complexity.
- **Task Status and Priority Management**: Users can set task priorities (High, Medium, Low) and track status (To Do, In Progress, Complete). This feature helps users focus on what matters most and understand their progress at a glance. Visual indicators make it easy to identify urgent tasks and current work status.
- **Due Date Management**: Users can assign due dates to tasks and receive visual indicators for upcoming and overdue items. The system highlights tasks approaching their due dates and clearly marks overdue tasks. This feature helps users stay on top of deadlines without requiring complex scheduling functionality.
- **Task Search and Filtering**: Users can search tasks by title/description and filter by status, priority, and due date ranges. This feature becomes essential as users accumulate more tasks, allowing them to quickly find specific items or focus on particular subsets of their work without scrolling through long lists.
- **Simple Task Organization**: Users can create basic categories or tags to organize tasks into logical groups (e.g., Work, Personal, Shopping). This lightweight organization system helps users mentally separate different areas of their life without the complexity of full project management. Categories are user-defined and flexible.
- **Data Persistence and Sync**: User tasks and preferences are automatically saved and synchronized across devices. This ensures users can access their tasks from phone, tablet, or computer seamlessly. Data is backed up securely and restored reliably, providing peace of mind that important task information won't be lost.

## License

MIT

---

Generated with [Product Builder](https://github.com/product-builder)
