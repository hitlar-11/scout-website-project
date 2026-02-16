'''# كشافة الإمام المهدي – فوج العماد حورتعلا

This is the full-stack web application for the "Al-Emad Scout Group" in Hourtaala, built with a Next.js frontend and an Express.js backend.

## Technology Stack

-   **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS, CSS Modules
-   **Backend**: Express.js, Node.js
-   **Database**: Simple JSON file (`/backend/data/db.json`)

## Project Structure

The project is organized into two main directories:

-   `/frontend`: Contains the Next.js client-side application.
-   `/backend`: Contains the Express.js REST API server.

## Getting Started

To run this project locally, follow these steps from the root directory (`/home/ubuntu/scout_website`).

### 1. Run the Backend Server

First, navigate to the backend directory, install dependencies, and start the development server.

```bash
cd backend
pnpm install
pnpm dev
```

The API server will start on `http://localhost:5000`. You can test it by visiting `/api/workshops` or other defined routes.

### 2. Run the Frontend Application

In a new terminal, navigate to the frontend directory, install dependencies, and start the development server.

```bash
cd frontend
pnpm install
pnpm dev
```

The Next.js application will be available at `http://localhost:3000`.

## Key Features Implemented

-   **Complete UI/UX**: 18+ pages designed according to the provided specifications.
-   **RTL Arabic Layout**: The entire website is optimized for a right-to-left Arabic interface.
-   **Responsive Design**: A mobile-first approach ensures the site looks great on all devices.
-   **Admin Dashboard**: A functional admin panel is available at `/admin` for managing content (UI only).
-   **Reusable Components**: A clean component architecture was used for UI elements like Cards, Buttons, and Modals.
-   **Styling**: A custom theme was created using CSS Modules and Tailwind CSS, based on the provided color palette and typography.
-   **Backend API**: A RESTful API built with Express.js provides data for workshops, stories, and more.
'''
