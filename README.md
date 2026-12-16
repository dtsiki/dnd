# `@dnd-kit` Drag-and-Drop UI Demo

A React-based file manager demo inspired by desktop OS. The project is designed to demonstrate architecture, separation of concerns and advanced state management in a TypeScript environment.

![Drag-and-Drop Demo](./docs/screenshot.png)

**Live Demo:** [https://dtsiki.github.io/dnd](https://dtsiki.github.io/dnd/)

**Context:** This project is a simplified and open-source recreation of the frontend architecture I developed for a real-world enterprise application. The original product used GraphQL и MobX, but this demo isolates those patterns and rebuilds them using standard React hooks and mock data to showcase my architectural approach without exposing any proprietary code.

## Features

- **Tree & Grid Synchronization:** A sidebar tree view and a main window grid view that stay in sync. Clicking a folder in the tree opens it in the grid.
- **File System Models:** Uses an Active Record-like pattern to encapsulate raw API data into domain models (`FileModel`).
- **Breadcrumb Navigation:** Navigate back to the root directory easily.
- **File Preview Placeholder:** Clicking a file in the tree or grid opens a modal with file details.
- **Drag & Drop:** Move files and folders between the tree and the grid, including nested folders.

## Tech Stack

- **Framework:** React 18, TypeScript, Vite
- **UI Library:** Ant Design (v5)
- **Styling:** Emotion (CSS-in-JS)
- **State Management:** Custom React Hooks
- **Drag & Drop:** `@dnd-kit/core`

## How to Run Locally

1. Clone the repository:

```bash
git clone https://github.com/dtsiki/dnd.git
```

2. Navigate to the project directory:

```bash
cd dnd
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

Or view the deployed version here: https://dtsiki.github.io/dnd

_Created as a portfolio project to demonstrate frontend architectural skills and TypeScript proficiency. All code is original and free of any confidential information._
