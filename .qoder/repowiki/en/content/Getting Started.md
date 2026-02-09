# Getting Started

<cite>
**Referenced Files in This Document**
- [README.md](file://README.md)
- [package.json](file://package.json)
- [vite.config.ts](file://vite.config.ts)
- [index.html](file://index.html)
- [src/main.tsx](file://src/main.tsx)
- [src/App.tsx](file://src/App.tsx)
- [src/components/ListComponent/ListGroup.tsx](file://src/components/ListComponent/ListGroup.tsx)
- [src/components/ListComponent/ListGroup.html.tsx](file://src/components/ListComponent/ListGroup.html.tsx)
- [src/components/ListComponent/ListGroup.css](file://src/components/ListComponent/ListGroup.css)
- [src/Message.tsx](file://src/Message.tsx)
- [src/styles/custom.css](file://src/styles/custom.css)
- [src/styles/tailwind.css](file://src/styles/tailwind.css)
- [tsconfig.json](file://tsconfig.json)
- [tsconfig.app.json](file://tsconfig.app.json)
- [tsconfig.node.json](file://tsconfig.node.json)
- [eslint.config.js](file://eslint.config.js)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Installation and Setup](#installation-and-setup)
6. [Running the Application](#running-the-application)
7. [Learning Objectives](#learning-objectives)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)

## Introduction
This React practice project is designed as a hands-on learning exercise for React fundamentals. It demonstrates core concepts such as component composition, state management, and UI integration using modern tooling. The project is bootstrapped with Vite for fast development, TypeScript for type safety, and Tailwind CSS for styling. It includes practical examples like a city selection component with local state and a simple message component to reinforce fundamental React patterns.

## Project Structure
The project follows a straightforward, beginner-friendly layout that separates concerns into logical folders and files:
- Public assets and HTML shell live under the root and public directories.
- Application code resides under src/, organized by features and shared components.
- Styles are modularized with Tailwind CSS integration and custom overrides.
- Build and development configurations are centralized in Vite and TypeScript config files.

```mermaid
graph TB
Root["Project Root"]
Public["public/"]
Src["src/"]
Assets["src/assets/"]
Components["src/components/"]
Styles["src/styles/"]
AppTSX["src/App.tsx"]
MainTSX["src/main.tsx"]
IndexHTML["index.html"]
Root --> Public
Root --> Src
Src --> Assets
Src --> Components
Src --> Styles
Src --> AppTSX
Src --> MainTSX
Root --> IndexHTML
```

**Diagram sources**
- [index.html](file://index.html#L1-L14)
- [src/main.tsx](file://src/main.tsx#L1-L15)
- [src/App.tsx](file://src/App.tsx#L1-L10)

**Section sources**
- [index.html](file://index.html#L1-L14)
- [src/main.tsx](file://src/main.tsx#L1-L15)
- [src/App.tsx](file://src/App.tsx#L1-L10)

## Core Components
This project showcases two primary components that demonstrate key React concepts:

- ListGroup component: Demonstrates local state management with useState and renders a PrimeReact ListBox for city selection. It passes state and handlers down to a presentational child component.
- Message component: A simple functional component that conditionally renders JSX and applies Tailwind CSS classes for styling.

```mermaid
classDiagram
class App {
+renders ListGroup
}
class ListGroup {
+useState selectedCity
+cities array
+returns ListGroupHtml
}
class ListGroupHtml {
+props : selectedCity, setSelectedCity, cities
+ListBox component
}
class Message {
+conditional rendering
+Tailwind classes
}
App --> ListGroup : "composition"
ListGroup --> ListGroupHtml : "delegates UI"
App --> Message : "optional composition"
```

**Diagram sources**
- [src/App.tsx](file://src/App.tsx#L1-L10)
- [src/components/ListComponent/ListGroup.tsx](file://src/components/ListComponent/ListGroup.tsx#L1-L22)
- [src/components/ListComponent/ListGroup.html.tsx](file://src/components/ListComponent/ListGroup.html.tsx#L1-L26)
- [src/Message.tsx](file://src/Message.tsx#L1-L16)

Key implementation highlights:
- State management: The ListGroup component initializes and updates local state for the selected city.
- Component composition: The ListGroup component delegates UI rendering to ListGroupHtml, separating logic from presentation.
- UI integration: PrimeReact ListBox is integrated with Tailwind CSS classes for styling.

**Section sources**
- [src/components/ListComponent/ListGroup.tsx](file://src/components/ListComponent/ListGroup.tsx#L1-L22)
- [src/components/ListComponent/ListGroup.html.tsx](file://src/components/ListComponent/ListGroup.html.tsx#L1-L26)
- [src/Message.tsx](file://src/Message.tsx#L1-L16)

## Architecture Overview
The application bootstraps through a minimal HTML shell and mounts the React root in main.tsx. Vite handles module resolution and hot module replacement during development. Tailwind CSS is configured via the Vite plugin and imported in the main entry point.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant HTML as "index.html"
participant Main as "src/main.tsx"
participant App as "src/App.tsx"
participant List as "src/components/ListComponent/ListGroup.tsx"
participant ListUI as "ListGroup.html.tsx"
Browser->>HTML : Load page
HTML->>Main : Import /src/main.tsx
Main->>App : Render <App/>
App->>List : Render <ListGroup/>
List->>ListUI : Pass props and state
ListUI-->>Browser : Render ListBox UI
```

**Diagram sources**
- [index.html](file://index.html#L1-L14)
- [src/main.tsx](file://src/main.tsx#L1-L15)
- [src/App.tsx](file://src/App.tsx#L1-L10)
- [src/components/ListComponent/ListGroup.tsx](file://src/components/ListComponent/ListGroup.tsx#L1-L22)
- [src/components/ListComponent/ListGroup.html.tsx](file://src/components/ListComponent/ListGroup.html.tsx#L1-L26)

## Installation and Setup
Follow these steps to set up the project locally:

Prerequisites
- Install Node.js (LTS recommended). The project uses modern tooling compatible with recent Node.js versions.

Steps
1. Clone or download the repository to your machine.
2. Open a terminal in the project root directory.
3. Install dependencies using your package manager:
   - npm: npm install
   - pnpm: pnpm install
   - yarn: yarn install
4. Verify Tailwind CSS is generated:
   - Run the Tailwind watch script to compile styles: npm run tailwind:watch
   - Confirm that output.css is created under src/styles/.

Verification
- After installing dependencies, run the development server and confirm the app loads in the browser.
- Ensure the ListBox UI renders without console errors.

**Section sources**
- [package.json](file://package.json#L1-L38)
- [vite.config.ts](file://vite.config.ts#L1-L9)
- [src/styles/custom.css](file://src/styles/custom.css#L1-L1)
- [src/styles/tailwind.css](file://src/styles/tailwind.css#L1-L3)

## Running the Application
Start the development server and access the application:

Quick Commands
- Start development server: npm run dev
- Build for production: npm run build
- Preview production build: npm run preview
- Run ESLint: npm run lint
- Watch Tailwind CSS: npm run tailwind:watch

Access the Application
- Open http://localhost:5173 in your browser after the dev server starts.
- You should see the ListGroup component with a ListBox for city selection.

**Section sources**
- [package.json](file://package.json#L6-L11)
- [vite.config.ts](file://vite.config.ts#L1-L9)
- [index.html](file://index.html#L1-L14)

## Learning Objectives
By working through this project, you will learn:
- Component composition: How parent components pass data and callbacks to child components.
- State management: Using useState to manage local component state and update the UI reactively.
- UI integration: Incorporating third-party UI libraries (PrimeReact) alongside Tailwind CSS for styling.
- Modern tooling: Working with Vite, TypeScript, and ESLint for a productive development workflow.
- File organization: Structuring a React project with clear separation of concerns.

These objectives align with the project’s implementation, where ListGroup manages state and delegates UI rendering to ListGroupHtml, and where Tailwind CSS and PrimeReact are integrated into the application.

**Section sources**
- [src/components/ListComponent/ListGroup.tsx](file://src/components/ListComponent/ListGroup.tsx#L1-L22)
- [src/components/ListComponent/ListGroup.html.tsx](file://src/components/ListComponent/ListGroup.html.tsx#L1-L26)
- [src/main.tsx](file://src/main.tsx#L1-L15)
- [README.md](file://README.md#L1-L74)

## Troubleshooting Guide
Common setup issues and resolutions:

- Node.js version compatibility
  - Symptom: Errors during installation or runtime related to unsupported syntax.
  - Resolution: Use a current LTS version of Node.js and retry installation.

- Missing Tailwind output
  - Symptom: Styles not applied or missing output.css.
  - Resolution: Run the Tailwind watch script to generate output.css, then restart the dev server.

- Port conflicts
  - Symptom: Dev server fails to start due to port 5173 being in use.
  - Resolution: Stop the conflicting process or configure a different port in Vite configuration.

- TypeScript or ESLint errors
  - Symptom: Linting or type-checking warnings during development.
  - Resolution: Review ESLint configuration and TypeScript strictness settings. Adjust as needed for your environment.

- PrimeReact theme not loading
  - Symptom: ListBox appears unstyled.
  - Resolution: Ensure the PrimeReact CSS imports are present in the main entry and that Tailwind utilities are included.

**Section sources**
- [package.json](file://package.json#L1-L38)
- [vite.config.ts](file://vite.config.ts#L1-L9)
- [src/main.tsx](file://src/main.tsx#L1-L15)
- [src/styles/custom.css](file://src/styles/custom.css#L1-L1)
- [src/styles/tailwind.css](file://src/styles/tailwind.css#L1-L3)
- [eslint.config.js](file://eslint.config.js#L1-L24)
- [tsconfig.app.json](file://tsconfig.app.json#L1-L29)
- [tsconfig.node.json](file://tsconfig.node.json#L1-L27)

## Conclusion
This getting started guide introduces you to a practical React learning environment built with Vite, TypeScript, Tailwind CSS, and PrimeReact. By following the setup steps, exploring the core components, and experimenting with state and UI integration, you will gain hands-on familiarity with React fundamentals. Use the troubleshooting tips to resolve common issues and refer back to the learning objectives as you extend the project.