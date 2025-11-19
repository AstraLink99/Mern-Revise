# Todo App - Task Management

A modern, responsive todo list application built with React, TypeScript, and Vite. This app helps you manage your tasks efficiently with features like date selection, task filtering, weekly progress tracking, and more.

## Features

- **Onboarding Screen**: Welcome screen with modern design
- **Home Screen**: 
  - Search functionality
  - Date selector (weekly calendar view)
  - Task summary cards (completed and pending tasks)
  - Weekly progress bar
  - Task list with today's tasks
  - Floating action button to add new tasks
- **New Task Modal**: Create and edit tasks with:
  - Task title
  - Start and end time
  - Date selection
  - Description
- **Search Screen**: Search and filter tasks across all dates
- **Task Management**:
  - Add new tasks
  - Edit existing tasks
  - Delete tasks
  - Mark tasks as complete/incomplete

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Navigation
- **date-fns** - Date manipulation
- **CSS3** - Styling

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── DateSelector.tsx
│   ├── TaskList.tsx
│   ├── TaskSummaryCards.tsx
│   ├── WeeklyProgress.tsx
│   └── NewTaskModal.tsx
├── context/            # React context for state management
│   └── TaskContext.tsx
├── pages/              # Page components
│   ├── Onboarding.tsx
│   ├── Home.tsx
│   └── Search.tsx
├── types/              # TypeScript type definitions
│   └── task.ts
├── App.tsx             # Main app component with routing
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## Usage

1. **Onboarding**: Start at the onboarding screen and click "Get Started"
2. **View Tasks**: The home screen shows tasks for the selected date
3. **Add Task**: Click the floating action button (+) to add a new task
4. **Edit Task**: Click the edit icon (✏️) on any task
5. **Complete Task**: Click the checkbox to mark a task as complete
6. **Delete Task**: Click the delete icon (🗑️) on any task
7. **Search**: Click the search bar or navigate to the search page
8. **Change Date**: Use the date selector to view tasks for different days

## Design

The app follows a modern design with:
- Blue (#4A90E2) as the primary color
- Red (#E74C3C) for pending tasks
- Clean white backgrounds
- Rounded corners and smooth transitions
- Responsive layout for mobile and desktop

## License

This project is created for assessment purposes.

