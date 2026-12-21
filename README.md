# Car Shop Frontend

React and TypeScript frontend for the Car Shop full-stack application.

## Overview

Car Shop is a full-stack application for managing vehicle inventory.

The frontend provides an interactive user interface for vehicle management, authentication, session management, and communication with the Spring Boot backend.

The application is maintained incrementally using GitHub Flow, dedicated development branches, automated testing, pull requests, and controlled releases.

## Repositories

Both applications belong to the [Car Shop GitHub organization](https://github.com/car-shop-app).

| Application | Repository                                                             |
| ----------- | ---------------------------------------------------------------------- |
| Frontend    | [car-shop-frontend](https://github.com/car-shop-app/car-shop-frontend) |
| Backend     | [car-shop-backend](https://github.com/car-shop-app/car-shop-backend)   |

Each repository maintains independent Git history, branches, pull requests, and release versions.

## Features

- User login and logout.
- Vehicle inventory listing.
- Vehicle creation, editing, and deletion.
- Interactive vehicle data grid.
- Material UI forms and dialogs.
- JWT-based authentication integration.
- Automatic access token refresh.
- Authentication session restoration.
- Idle session timeout.
- Session timeout dialog.
- Role-based user interface: the edit and delete actions are shown to administrators only.
- Centralized API integration.
- Server-state management using TanStack Query.
- Automated component and authentication-related testing.

## Technology Stack

| Technology            | Purpose                              |
| --------------------- | ------------------------------------ |
| React                 | User interface framework             |
| TypeScript            | Type-safe application development    |
| Vite                  | Development server and build tooling |
| Material UI           | User interface components            |
| Material UI Data Grid | Vehicle inventory table              |
| TanStack Query        | Server-state management              |
| Axios                 | HTTP API communication               |
| React Context         | Shared authentication state          |
| React Hooks           | Component and application logic      |
| Vitest                | Automated testing                    |
| React Testing Library | Component testing                    |
| ESLint                | Code quality and linting             |
| npm                   | Dependency management                |
| Visual Studio Code    | Recommended development environment  |

Refer to `package.json` and `package-lock.json` for current dependency versions.

## Application Architecture

```text
React User Interface
        |
Components and Hooks
        |
React Context / TanStack Query
        |
API Integration / Axios
        |
Spring Boot REST API
        |
MySQL Database
```

This diagram represents the logical application architecture.

## Workspace Setup

The Car Shop application consists of two independent Git repositories.

Developers may create a workspace directory in any location on their local machine.

For example, navigate to a directory of your choice and execute:

```bash
mkdir car-shop
cd car-shop

git clone https://github.com/car-shop-app/car-shop-backend.git
git clone https://github.com/car-shop-app/car-shop-frontend.git
```

Repository access and GitHub authentication may be required.

The resulting workspace structure should be similar to:

```text
car-shop/
├── car-shop-backend/
│   └── .git/
└── car-shop-frontend/
    └── .git/
```

The workspace name and location are determined by the developer.

The parent directory is not a Git repository. Each application is an independent Git repository.

Do not initialize Git in the parent workspace directory.

If both repositories have already been cloned, skip the cloning instructions.

From the parent workspace, enter the frontend repository:

```bash
cd car-shop-frontend
```

All subsequent frontend commands in this document assume that the terminal is already open at the frontend repository root.

Verify the repository location:

```bash
git rev-parse --show-toplevel
git remote -v
git status
```

## Project Structure

```text
car-shop-frontend/
├── public/
│   ├── car-pic.png
│   └── vite.svg
├── src/
│   ├── api/
│   │   ├── authApi.ts
│   │   ├── carapi.ts
│   │   └── client.ts
│   ├── assets/
│   │   ├── auth/
│   │   ├── AuthProvider.tsx
│   │   ├── SessionTimeoutDialog.tsx
│   │   ├── SessionTimeoutDialog.test.tsx
│   │   ├── authContext.ts
│   │   ├── tokenStore.ts
│   │   ├── useAuth.ts
│   │   ├── useIdleLogout.ts
│   │   └── useIdleLogout.test.tsx
│   ├── components/
│   │   ├── AddCar.tsx
│   │   ├── CarDialogContent.tsx
│   │   ├── Carlist.tsx
│   │   ├── Carlist.auth.test.tsx
│   │   ├── EditCar.tsx
│   │   └── Login.tsx
│   ├── config/
│   │   └── apiConfig.ts
│   ├── App.css
│   ├── App.tsx
│   ├── App.test.tsx
│   ├── Carlist.test.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── testSetup.ts
│   ├── types.ts
│   └── vite-env.d.ts
├── .eslintrc.cjs
├── .gitignore
├── AGENTS.md
├── README.md
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

The project structure may evolve as new features are introduced.

## Prerequisites

Install the following before running the application:

- Git.
- Node.js compatible with the current project dependencies.
- npm.
- Visual Studio Code or another compatible development environment.
- A running Car Shop backend for integrated functionality.

Verify the Node.js and npm installations:

```bash
node --version
npm --version
```

## Getting Started

### 1. Open the Project

Open the cloned `car-shop-frontend` repository directory in Visual Studio Code or your preferred development environment.

If the VS Code command-line launcher is installed, execute the following command from the repository root:

```bash
code .
```

### 2. Install Dependencies

```bash
npm ci
```

The `npm ci` command installs dependencies using the committed `package-lock.json`, providing reproducible dependency installations.

Do not commit the generated `node_modules` directory.

### 3. Configure the Backend API

Review:

```text
src/config/apiConfig.ts
```

The default local backend URL is:

```text
http://localhost:8080
```

Ensure that the API configuration matches the running backend.

If environment-based configuration is introduced, document the required variables using a sanitized `.env.example` file.

Never place confidential credentials or signing secrets in frontend environment variables.

Variables prefixed with `VITE_` are exposed to browser code.

### 4. Start the Backend

Open the backend repository in a separate terminal or development environment.

Follow the backend README instructions to configure MySQL, environment variables, and Spring Boot.

Backend repository:

https://github.com/car-shop-app/car-shop-backend

Start the backend before testing integrated frontend functionality.

### 5. Start the Frontend

From the frontend repository root:

```bash
npm run dev
```

Open the development URL displayed in the terminal.

The default URL is:

http://localhost:5173

The actual port may differ depending on local configuration and port availability.

## Available npm Commands

| Command                 | Purpose                                      |
| ----------------------- | -------------------------------------------- |
| `npm ci`                | Install dependencies using the lockfile      |
| `npm run dev`           | Start the Vite development server            |
| `npm run build`         | Generate a production build                  |
| `npm run test`          | Start the automated test runner              |
| `npm run test -- --run` | Run tests once                               |
| `npm run lint`          | Run linting when configured                  |
| `npm run preview`       | Preview the production build when configured |

Refer to the scripts section of `package.json` for the current supported commands.

## Authentication Architecture

The frontend integrates with the Spring Boot authentication API.

The baseline authentication architecture includes:

- Login and logout functionality.
- Authentication state managed through React Context.
- The access token is kept in memory only. It is never stored in `localStorage` or `sessionStorage`.
- The refresh token is an httpOnly cookie managed by the browser. Frontend code cannot read it.
- Axios integration: the access token is sent with API requests. After a 401 the client refreshes the session once and retries the request.
- Session restoration after a browser reload through the backend refresh endpoint.
- Idle session timeout: a warning dialog after 14 minutes without activity and automatic logout at 15 minutes. Activity is shared between browser tabs, and a keep-alive refresh runs while the user is active.
- Role-based interface: the edit and delete actions are shown only to users with `ROLE_ADMIN`. The backend enforces the same rule.

Relevant authentication files:

```text
src/auth/AuthProvider.tsx
src/auth/authContext.ts
src/auth/tokenStore.ts
src/auth/useAuth.ts
src/auth/useIdleLogout.ts
src/auth/SessionTimeoutDialog.tsx
src/api/authApi.ts
src/api/client.ts
```

Authentication changes must preserve compatibility with the backend security implementation.

The backend remains responsible for enforcing authorization.

## API Integration

The frontend communicates with the backend through centralized API modules.

```text
src/api/
├── authApi.ts
├── carapi.ts
└── client.ts
```

Application API configuration is located in:

```text
src/config/apiConfig.ts
```

TanStack Query is used for server-state management, including retrieving and updating vehicle inventory.

## Local Development URLs

| Application | URL                   |
| ----------- | --------------------- |
| Frontend    | http://localhost:5173 |
| Backend     | http://localhost:8080 |

Ensure that the backend CORS configuration permits the appropriate frontend development origin.

## Testing

Run the automated tests:

```bash
npm run test -- --run
```

Start the test runner in its normal development mode:

```bash
npm run test
```

The application uses Vitest and React Testing Library.

Existing baseline test files include:

```text
src/App.test.tsx
src/Carlist.test.tsx
src/components/Carlist.auth.test.tsx
src/auth/SessionTimeoutDialog.test.tsx
src/auth/useIdleLogout.test.tsx
```

Test configuration includes:

```text
src/testSetup.ts
vite.config.ts
```

New functionality should include relevant automated tests.

The current automated tests mock the API client and do not need a running backend or a login.

Do not execute destructive tests against production or important development data.

## Continuous Integration

![CI](https://github.com/car-shop-app/car-shop-frontend/actions/workflows/ci.yml/badge.svg)

Every pull request and every push to `main` runs the **CI** workflow (`.github/workflows/ci.yml`) on GitHub Actions:

1. Install dependencies with `npm ci`.
2. Lint with `npm run lint`.
3. Type check with `npx tsc --noEmit`.
4. Run the tests with `npm run test -- --run`.
5. Build with `npm run build`.

Run the same checks locally before opening a pull request. The Node version is defined in `.nvmrc`.

## Code Quality

Run linting when configured:

```bash
npm run lint
```

Follow the existing TypeScript, React, and ESLint conventions.

Avoid suppressing errors without justification.

## Production Build

Generate the production build:

```bash
npm run build
```

Build output is generated under:

```text
dist/
```

Do not commit generated build output to GitHub.

The production frontend must be configured to communicate with the appropriate backend environment.

## Development Workflow

This repository follows GitHub Flow.

The `main` branch represents the stable application.

All development changes must follow this workflow:

```text
Requirement
    |
Create development branch
    |
Implement changes incrementally
    |
Test and verify
    |
Commit and push
    |
Create pull request
    |
Project owner review and approval
    |
Merge into main
```

Before starting development, verify that the terminal is open at the frontend repository root.

```bash
git status
git branch --show-current
git remote -v
```

After confirming there are no unrelated changes, synchronize `main` and create a development branch.

Example:

```bash
git switch main &&
git pull --ff-only origin main &&
git switch -c feature/user-registration
```

After implementing and testing the changes, review and stage the relevant files.

```bash
git status
git diff
git add src
git diff --cached
```

Commit and push the development branch.

```bash
git commit -m "feat: implement user registration interface"
git push -u origin feature/user-registration
```

Create a pull request targeting `main`.

Do not merge without explicit project owner approval.

Features affecting both frontend and backend require separate branches and pull requests in each repository.

For complete development policies and AI coding agent instructions, read [AGENTS.md](AGENTS.md).

## Versioning

The application follows Semantic Versioning.

| Version  | Description                       |
| -------- | --------------------------------- |
| `v1.0.0` | Initial working frontend baseline |

Frontend and backend versions may evolve independently.

Published release tags provide identifiable recovery points.

To inspect the initial baseline without changing `main`:

```bash
git switch -c recovery/v1.0.0 v1.0.0
```

Only create new release tags after the relevant changes have been merged, verified, and approved.

Do not overwrite existing published release tags.

## Portability

The application must remain independent of individual development environments.

- Use repository-relative filesystem paths.
- Do not hardcode developer-specific absolute paths.
- Use environment variables for environment-specific configuration.
- Do not assume a particular operating system or IDE.
- Keep local IDE configurations and confidential settings outside version control.
- Resolve repository locations dynamically when performing automated operations.

## Security

Never commit:

- Passwords.
- JWT signing secrets.
- Access tokens.
- Refresh tokens.
- Authentication cookies.
- Private keys.
- Confidential API credentials.
- Sensitive environment files.

Frontend code and browser-accessible environment variables must never contain confidential backend secrets.

Review staged changes before committing.

## Future Development

Potential improvements include:

- User registration.
- Expanded vehicle management functionality.
- Search and filtering improvements.
- Additional pages and navigation.
- Protected routes with a router, once the application has more than one page.
- Dashboard and reporting features.
- Improved accessibility and responsiveness.
- Expanded automated testing.
- GitHub Actions CI/CD.
- Production deployment automation.

These are potential enhancements, not claims of existing functionality.

Each improvement must be implemented through the established branch and pull request workflow.

## Maintainer

Kevin Chemutai

GitHub organization: https://github.com/car-shop-app

## Project Status

Active incremental development.

The initial `v1.0.0` baseline was verified locally with the backend before being committed and tagged.
