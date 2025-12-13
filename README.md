# EzeeVerse - Next.js Starter

This is a starter web application built with Next.js, designed to showcase a modern, professional, and highly immersive user interface for a fictional crypto payment infrastructure company called EzeeVerse.

## Project Overview

The application is a single-page marketing website that highlights the company's services, features, and mission. It is built with a focus on aesthetics and user experience, featuring advanced CSS for hyper-realistic 3D effects, dynamic animations, and a clean, modern design.

### Key Features:

-   **Hyper-realistic UI**: The interface uses advanced CSS techniques to create a sense of depth, lighting, and texture without relying on images.
-   **Responsive Design**: The layout is fully responsive and optimized for both desktop and mobile devices.
-   **Animated Sections**: The "Partners" section features a multi-lane "highway" of logos with continuous scrolling animations.
-   **Interactive Elements**: Components like cards and buttons have 3D transform effects on hover to enhance user interaction.

## Tech Stack

This project is built with the following technologies:

-   **Framework**: [Next.js](https://nextjs.org/) (v15) with App Router
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**:
    -   [Tailwind CSS](https://tailwindcss.com/) for utility-first styling.
    -   [ShadCN UI](https://ui.shadcn.com/) for the base component library.
    -   Custom CSS in `src/app/globals.css` for advanced animations, textures, and lighting effects.
-   **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react) for a clean and consistent icon set.
-   **Forms**:
    -   [React Hook Form](https://react-hook-form.com/) for performant form state management.
    -   [Zod](https://zod.dev/) for schema validation.
-   **Linting/Formatting**: Standard Next.js configuration with ESLint and Prettier.

## Project Structure

The project follows the standard Next.js App Router structure:

```
.
├── src
│   ├── app
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Main entry page
│   │   ├── globals.css        # Global styles and custom CSS
│   │   └── actions.ts         # Server actions (e.g., for form handling)
│   ├── components
│   │   ├── layout             # Header and Footer components
│   │   ├── sections           # Components for each page section (e.g., Hero, About)
│   │   └── ui                 # Core UI components from ShadCN
│   ├── hooks                  # Custom React hooks (e.g., use-toast)
│   └── lib                    # Utility functions and placeholder data
├── public                     # Static assets (if any)
├── .env                       # Environment variables
├── next.config.ts             # Next.js configuration
├── tailwind.config.ts         # Tailwind CSS configuration
└── package.json               # Project dependencies and scripts
```

## Getting Started

To get the project up and running on your local machine, follow these steps.

### Prerequisites

-   [Node.js](https://nodejs.org/en/) (v18.x or later recommended)
-   [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1.  Clone the repository to your local machine:
    ```bash
    git clone <repository-url>
    ```
2.  Navigate to the project directory:
    ```bash
    cd <project-directory>
    ```
3.  Install the project dependencies:
    ```bash
    npm install
    ```

### Running the Development Server

Once the dependencies are installed, you can start the local development server:

```bash
npm run dev
```

This will start the application in development mode with hot-reloading. Open [http://localhost:9002](http://localhost:9002) in your browser to view the website.

### Building for Production

To create a production-ready build of the application, run the following command:

```bash
npm run build
```

This command bundles the application for production, optimizing it for the best performance.

### Running in Production Mode

After building the project, you can start the application in production mode:

```bash
npm run start
```

This will run the optimized version of the application, which is suitable for deployment.
