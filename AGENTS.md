# Car Shop Frontend — Developer and AI Agent Instructions

## 1. Purpose

This document defines the mandatory development workflow for human developers and AI coding agents working on the Car Shop frontend application.

All contributors must follow these instructions when implementing features, fixing bugs, refactoring code, updating dependencies, adding tests, or making configuration and documentation changes.

The primary objectives are:

- Maintainability.
- Security.
- Stability.
- Usability.
- Traceability.
- Testability.
- Incremental development.
- Controlled and reversible changes.

The project owner retains final authority over merging and releasing changes.

## 2. Project Context

Car Shop is a full-stack application consisting of two independent Git repositories.

### GitHub Organization

- Organization: `car-shop-app`
- URL: https://github.com/car-shop-app

### Frontend Repository

- Repository: `car-shop-frontend`
- URL: https://github.com/car-shop-app/car-shop-frontend
- Default branch: `main`
- Initial stable baseline: `v1.0.0`
- Initial commit: `c4fe25e`
- Default development port: `5173`
- Recommended IDE: Visual Studio Code

### Backend Repository

- Repository: `car-shop-backend`
- URL: https://github.com/car-shop-app/car-shop-backend
- Default branch: `main`
- Initial stable baseline: `v1.0.0`
- Initial commit: `3f87b5c`
- Default development port: `8080`
- Recommended IDE: IntelliJ IDEA

Each application maintains independent Git history, branches, commits, pull requests, and release tags.

Always inspect the latest source code and Git history. Do not assume that the initial baseline represents the current implementation.

Read `README.md` before beginning development.

## 3. Workspace and Repository Discovery

The recommended workspace structure is:

```text
car-shop/
├── car-shop-backend/
│   ├── .git/
│   ├── AGENTS.md
│   └── README.md
└── car-shop-frontend/
    ├── .git/
    ├── AGENTS.md
    └── README.md
```

The workspace name and location are determined by the developer.

The parent workspace is not a Git repository.

The repositories may also exist in separate developer-selected locations.

Assume that the required repositories have already been cloned unless the developer indicates otherwise.

All frontend commands in this document assume that the terminal is already open at the frontend repository root.

Before performing Git operations, verify the repository identity:

```bash
git rev-parse --show-toplevel
git remote -v
git branch --show-current
git status
```

The expected frontend remote is:

```text
https://github.com/car-shop-app/car-shop-frontend.git
```

Equivalent SSH remote URLs are acceptable.

If working from the parent workspace, enter the frontend repository:

```bash
cd car-shop-frontend
```

Do not execute repository-specific Git commands from the parent workspace.

### Portability Rules

- Never assume a developer-specific filesystem path.
- Never hardcode usernames or home directory locations.
- Never assume the repositories are located on the Desktop.
- Never assume a particular operating system or IDE.
- Use repository-relative paths wherever possible.
- Use environment variables for environment-specific configuration.
- Discover repository locations dynamically.
- Do not search unrelated directories or clone additional repositories without authorization.
- If a required repository cannot be located, request its location from the developer.

Session-specific commands may use a verified local path when necessary, but permanent documentation and application code must remain portable.

## 4. Technology Stack

The frontend uses:

- React.
- TypeScript.
- Vite.
- Material UI.
- Material UI Data Grid.
- TanStack Query.
- Axios.
- React Context.
- React Hooks.
- Vitest.
- React Testing Library.
- ESLint.
- npm.

Inspect `package.json` and `package-lock.json` for current dependencies and versions.

Do not introduce new frameworks or dependencies unnecessarily.

## 5. Frontend Architecture and Development Standards

The existing application contains the following areas:

- `src/components`: User interface components.
- `src/api`: API integration and Axios configuration.
- `src/auth`: Authentication state, session management, and related hooks.
- `src/config`: Application configuration.
- `src/assets`: Application assets.
- `src/types.ts`: Shared TypeScript types.
- `src/App.tsx`: Main application component.
- `src/main.tsx`: Application entry point.
- `public`: Public static assets.
- Automated tests located alongside relevant source files.

Follow the existing architecture unless an architectural improvement is explicitly required.

### General Development Standards

- Write readable and maintainable TypeScript.
- Prefer meaningful component, function, variable, and type names.
- Use functional React components and hooks.
- Maintain clear separation between presentation, API integration, and authentication logic.
- Avoid duplicating existing components and business logic.
- Reuse shared components where appropriate.
- Avoid unnecessary abstractions and premature optimization.
- Avoid unrelated refactoring.
- Preserve existing functionality.
- Follow existing formatting and naming conventions.
- Explain significant architectural decisions.

### TypeScript Standards

- Use appropriate interfaces and types.
- Avoid unnecessary use of `any`.
- Avoid suppressing TypeScript errors without justification.
- Handle nullable and optional values correctly.
- Maintain accurate API request and response types.
- Prefer type-safe component properties and event handlers.

### React Standards

- Follow the Rules of Hooks.
- Keep components focused on their responsibilities.
- Use local state for component-specific state.
- Use React Context for appropriate shared application state.
- Use TanStack Query for server-state management.
- Avoid unnecessary effects and duplicated state.
- Handle effect cleanup correctly.
- Account for React Strict Mode behavior.
- Avoid unnecessary re-renders without sacrificing readability.

## 6. Mandatory Git Workflow

The project follows GitHub Flow.

The `main` branch represents the stable application.

Never implement development changes directly on `main`.

Every independent feature, bug fix, refactoring task, documentation change, or technical improvement must have a dedicated development branch.

The required development lifecycle is:

1. Understand the requirement.
2. Inspect the current implementation.
3. Identify affected repositories.
4. Propose an implementation plan.
5. Generate descriptive branch names.
6. Check the Git working tree.
7. Synchronize the local `main` branch.
8. Create the development branch.
9. Implement changes incrementally.
10. Add or update relevant tests.
11. Run tests, linting, and production builds.
12. Perform browser-based functional and regression testing.
13. Review changes and check for sensitive information.
14. Commit the changes.
15. Push the development branch.
16. Create a pull request targeting `main`.
17. Request project owner review.
18. Address review feedback.
19. Obtain explicit approval.
20. Merge the approved pull request.
21. Synchronize the local `main` branch.
22. Clean up completed branches.

Passing tests does not constitute permission to merge.

## 7. Branch Naming Conventions

Use descriptive lowercase branch names with hyphens.

| Prefix      | Purpose                               |
| ----------- | ------------------------------------- |
| `feature/`  | New functionality                     |
| `bugfix/`   | Bug fixes                             |
| `hotfix/`   | Urgent critical fixes                 |
| `refactor/` | Code improvements                     |
| `security/` | Security improvements                 |
| `test/`     | Automated testing                     |
| `chore/`    | Maintenance and dependencies          |
| `docs/`     | Documentation                         |
| `ci/`       | Continuous integration and deployment |
| `perf/`     | Performance improvements              |
| `revert/`   | Reverting previously merged changes   |

Examples:

```text
feature/user-registration
feature/car-search
feature/dashboard
bugfix/login-validation
bugfix/session-timeout
security/authentication-handling
refactor/auth-context
test/car-list
docs/development-workflow
ci/frontend-build
perf/car-list-rendering
```

When a GitHub issue exists, its number may be included.

Example:

```text
feature/12-user-registration
```

AI coding agents must generate the actual branch name before implementation.

Do not create a separate branch for every small adjustment within the same feature.

Continue using the existing feature branch for related changes and review feedback.

Independent features and unrelated bug fixes require separate branches.

## 8. Before Making Changes

The coding agent must inspect:

```bash
git status
git branch --show-current
git remote -v
```

Confirm that the repository is `car-shop-frontend`.

If unexpected uncommitted changes exist, stop and request clarification before switching branches or modifying affected files.

Never discard, overwrite, stash, or reset unrelated user changes without permission.

For a new feature, synchronize `main` and create the branch.

Example:

```bash
git switch main &&
git pull --ff-only origin main &&
git switch -c feature/user-registration
```

The branch name above is illustrative. Generate a branch name appropriate to the actual task.

If terminal access is available and the development task is authorized, create the branch before editing code.

If terminal access is unavailable, provide the exact commands for the project owner to execute.

If an appropriate feature branch already exists, inspect its status and continue working on it when appropriate.

Do not create duplicate branches unnecessarily.

Stop if Git operations fail. Do not automatically reset or force-push to resolve Git errors.

## 9. Incremental Implementation

Implement changes in small, logical, testable increments.

For larger features:

1. Identify affected components and dependencies.
2. Review the existing API contract.
3. Define required TypeScript types.
4. Implement or update API integration.
5. Implement required components and state management.
6. Handle validation, loading, success, and error states.
7. Add or update automated tests.
8. Verify functionality in the browser.

The exact implementation order may vary depending on the feature.

Multiple meaningful commits are permitted on the same development branch.

Do not include unrelated features or fixes in the same pull request.

For large tasks, propose independently reviewable implementation phases where practical.

Each independently delivered phase must follow the established branch and pull request workflow.

## 10. Full-Stack Feature Coordination

A feature affecting both the frontend and backend requires two independent development branches and two independent pull requests.

Use matching branch names where practical.

Example:

Frontend repository:

```text
feature/user-registration
```

Backend repository:

```text
feature/user-registration
```

Although the branch names are identical, they belong to separate Git repositories.

The coding agent must:

- Locate and verify both repositories.
- Read the `AGENTS.md` and `README.md` files in both repositories.
- Identify required changes in each application.
- Check the working tree in both repositories.
- Create independent branches before modifying code.
- Review the backend API contract.
- Confirm request and response structures.
- Confirm authentication and authorization requirements.
- Handle backend validation and error responses appropriately.
- Avoid assuming that unimplemented API endpoints already exist.
- Preserve backward compatibility where practical.
- Test both applications independently and together.
- Generate separate commit messages and pull requests.
- Cross-reference related pull requests.
- Recommend the appropriate merge and deployment order.

For backward-compatible API additions, the backend will normally be merged before the frontend.

For breaking changes, propose a coordinated migration strategy that avoids leaving either application in an incompatible state.

Merging two repositories is not an atomic operation.

Do not modify the backend repository for a frontend-only task unless necessary and authorized.

## 11. API Integration Standards

Use the existing API architecture.

Relevant baseline files include:

```text
src/api/client.ts
src/api/authApi.ts
src/api/carapi.ts
src/config/apiConfig.ts
```

When adding API functionality:

- Reuse the existing Axios client where appropriate.
- Keep API endpoint configuration centralized.
- Use accurate TypeScript request and response types.
- Handle API errors consistently.
- Preserve existing authentication interceptors.
- Preserve token refresh behavior.
- Avoid duplicating authentication logic.
- Avoid unnecessary direct HTTP calls inside UI components.
- Use TanStack Query appropriately for server-state management.
- Invalidate or update affected queries after successful mutations.
- Handle loading, empty, error, and success states.

Review the backend API contract before changing existing integrations.

## 12. Authentication and Session Management

The baseline authentication architecture includes:

- React Context for authentication state.
- Authentication provider.
- Authentication hooks.
- In-memory access token management.
- Axios authentication integration.
- Refresh token handling.
- Session restoration.
- Idle session timeout.
- Session timeout dialog.
- Login and logout functionality.

Relevant baseline files include:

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

Inspect the current implementation before modifying authentication behavior.

Preserve existing refresh token concurrency controls and session restoration behavior.

Do not introduce persistent browser storage for sensitive authentication tokens without explicit approval and a documented security assessment.

Do not weaken authentication or session security merely to make a feature work.

Frontend authorization checks improve user experience but do not replace backend authorization enforcement.

## 13. User Interface Standards

Use the existing Material UI component library and design conventions.

When implementing user-facing functionality:

- Maintain consistent layout and spacing.
- Provide clear form labels.
- Provide appropriate input validation.
- Display meaningful error messages.
- Display loading indicators during asynchronous operations.
- Handle empty data states.
- Provide feedback for successful operations.
- Consider keyboard navigation and accessibility.
- Avoid unnecessary visual complexity.
- Maintain reasonable responsiveness.
- Preserve existing functionality and styling unless changes are required.

Use existing reusable components where appropriate.

For significant UI changes, provide screenshots when available.

## 14. Security Requirements

Never commit:

- Passwords.
- JWT signing secrets.
- Access tokens.
- Refresh tokens.
- Authentication cookies.
- Private keys.
- Confidential API credentials.
- Sensitive environment files.

Preserve the existing `.gitignore` rules.

Vite environment variables prefixed with `VITE_` are exposed to browser code.

Never store confidential backend credentials or signing secrets in frontend environment variables.

Do not log authentication tokens or passwords.

Do not expose sensitive backend error details to users.

Avoid introducing insecure HTML rendering or unnecessary security bypasses.

Review authentication and session-related changes carefully.

Do not expose confidential values in logs, test output, screenshots, pull requests, or AI completion reports.

## 15. Dependency Management

Use npm for dependency management.

Commit both:

```text
package.json
package-lock.json
```

Use the existing lockfile for reproducible installations:

```bash
npm ci
```

When introducing a dependency:

- Explain why it is necessary.
- Prefer established and maintained packages.
- Check compatibility with existing dependencies.
- Review relevant security implications.
- Avoid adding dependencies for functionality already available.
- Commit the corresponding lockfile changes.

Do not commit `node_modules/` or generated build output.

## 16. Testing and Verification

Install dependencies when required:

```bash
npm ci
```

Run automated tests:

```bash
npm run test -- --run
```

Verify the production build:

```bash
npm run build
```

Run linting when configured:

```bash
npm run lint
```

Start the development server:

```bash
npm run dev
```

The coding agent must:

- Add tests for new functionality where appropriate.
- Add regression tests for bug fixes.
- Test relevant success and failure scenarios.
- Test loading and empty states.
- Test form validation.
- Test authentication behavior when affected.
- Verify API integration.
- Perform browser-based verification where available.
- Report actual test, lint, and build results.
- Clearly identify checks that could not be executed.

Never claim that tests passed unless they were actually executed successfully.

Use an appropriate development or test backend for integrated testing.

Do not execute destructive tests against production or important development data.

For documentation-only changes, review the documentation, links, and commands. Application tests may be omitted when runtime behavior is unaffected, but the reason must be documented.

Do not merge changes with unresolved test failures unless the owner explicitly approves a documented exception and applicable repository checks permit it.

## 17. Commit Message Standards

Use Conventional Commits where practical.

Examples:

```text
feat: implement user registration interface
fix: resolve login validation error
refactor: simplify authentication context
test: add registration component tests
security: improve session handling
docs: add frontend development instructions
chore: update npm dependencies
ci: configure frontend build workflow
perf: optimize car list rendering
```

Review changes before staging:

```bash
git status
git diff
```

Stage only files relevant to the task.

After staging:

```bash
git diff --cached --stat
git diff --cached
```

Do not commit unrelated changes or sensitive information.

Example:

```bash
git add src
git commit -m "feat: implement user registration interface"
git push -u origin feature/user-registration
```

The coding agent must provide commands using the actual changed files, branch name, and commit message for the task.

Avoid staging all repository files indiscriminately.

## 18. Pull Request Requirements

Every development branch must be submitted through a pull request targeting `main`, unless another target has been explicitly approved.

A pull request must contain sufficient information for another developer or AI reviewer to understand and evaluate the changes.

Use the following description structure:

```markdown
## Summary

Describe the purpose of this pull request.

## Related Issue

Reference the relevant GitHub issue, if applicable.

## Changes Implemented

Describe the main changes and affected functionality.

## Technical Decisions

Explain significant implementation decisions.

## UI and User Experience

Describe visual changes and include screenshots
when available.

## API Integration Changes

Document API contracts and integration changes.
State "None" when not applicable.

## Security Considerations

Describe relevant security implications.

## Testing

- [ ] Relevant automated tests passed
- [ ] Production build passed
- [ ] Linting passed
- [ ] Manual functional verification completed
- [ ] Regression testing completed
- [ ] Security review completed

## Test Results

Provide actual commands and results.
Identify failed or unexecuted checks.

## Related Pull Requests

Link the related backend pull request, if applicable.

## Configuration and Deployment

Document environment variables, dependencies,
and deployment requirements.

## Breaking Changes

Describe breaking changes or state "None".

## Known Limitations

Document unresolved issues or state "None".

## Recommended Merge Order

Identify dependencies and merge order.

## Review Status

Awaiting project owner review and approval.
```

Only mark checks as completed when they have actually been verified.

Use draft pull requests for incomplete implementations.

Update the pull request description as the implementation evolves.

## 19. Creating Pull Requests

If GitHub CLI is installed and authenticated, the coding agent may create a pull request when authorized.

Check authentication:

```bash
gh auth status
```

Example:

```bash
gh pr create \
  --repo car-shop-app/car-shop-frontend \
  --base main \
  --head feature/user-registration \
  --title "feat: implement user registration interface" \
  --body-file frontend-pr-description.md
```

The coding agent must generate the referenced description file before providing or executing this command.

The description file is a temporary local artifact and must not be accidentally committed.

For Windows or other shells, provide compatible command syntax or a single-line equivalent.

If GitHub CLI is unavailable, provide:

- The GitHub pull request creation link.
- The exact pull request title.
- The complete pull request description.
- The source and target branches.

Example comparison URL:

https://github.com/car-shop-app/car-shop-frontend/compare/main...feature/user-registration?expand=1

The coding agent must generate the actual URL using the task's branch name.

## 20. Human Review and Merge Approval

The project owner retains final authority over merging and releasing changes.

AI coding agents must never:

- Merge without explicit project owner approval.
- Push development changes directly to `main`.
- Approve their own work on behalf of the owner.
- Bypass required repository checks.
- Enable automatic merging without authorization.
- Force-push to `main`.
- Rewrite shared Git history.
- Delete unmerged branches without authorization.
- Create release tags without authorization.

The preferred merge strategy is squash merging.

Review feedback must be addressed on the existing development branch.

If material changes are made after approval, request renewed approval before merging.

Before merging, confirm that the pull request contains the reviewed changes and that applicable checks have passed.

After explicit approval, the pull request may be merged through GitHub or GitHub CLI.

Example:

```bash
gh pr merge PR_NUMBER --repo car-shop-app/car-shop-frontend --squash
```

Replace `PR_NUMBER` with the actual approved pull request number.

When practical, use the reviewed head commit SHA with the GitHub CLI `--match-head-commit` option to prevent merging unexpected changes.

Do not execute merge commands before approval.

After a successful merge:

```bash
git switch main
git pull --ff-only origin main
git fetch --prune
git status
```

Delete the completed local branch only after confirming that its pull request was merged and no additional local work needs to be preserved.

```bash
git branch -d feature/user-registration
```

Squash merging may cause Git to reject safe branch deletion.

Only after confirming the merge and checking for unpushed work may the branch be deleted using `git branch -D`.

## 21. Versioning and Releases

The initial stable baseline is `v1.0.0`.

Use Semantic Versioning:

- MAJOR: Breaking changes.
- MINOR: Backward-compatible functionality.
- PATCH: Backward-compatible fixes.

Frontend and backend versions may evolve independently.

Document compatible backend versions when releasing frontend changes that depend on new API functionality.

Do not create a release tag after every commit.

Release tags must represent approved and verified application states.

Never move, overwrite, or delete an existing published version tag without explicit authorization.

## 22. Rollback and Recovery

Prefer reverting merged changes through a dedicated branch and pull request.

Example:

```bash
git switch main &&
git pull --ff-only origin main &&
git switch -c revert/user-registration
```

Revert the relevant merged commit:

```bash
git revert COMMIT_SHA
git push -u origin revert/user-registration
```

Replace `COMMIT_SHA` with the relevant merged commit.

For squash-merged pull requests, use the resulting squash commit SHA.

Test the reverted application and obtain approval before merging.

To inspect the original baseline:

```bash
git switch -c recovery/v1.0.0 v1.0.0
```

Do not use destructive resets or force-pushes as the standard rollback strategy.

Review backend compatibility before reverting frontend changes.

## 23. Mandatory AI Agent Completion Report

Every implementation must conclude with the following information.

### Implementation Summary

Describe the completed changes.

### Repository and Branch Information

- Frontend affected: Yes or No.
- Frontend branch: Actual branch name or N/A.
- Backend affected: Yes or No.
- Backend branch: Actual branch name or N/A.

### Files Changed

List files created, modified, or deleted and their purpose.

### Technical Decisions

Explain significant implementation decisions.

### UI and API Changes

Document user interface changes, API integration changes, and compatibility implications.

### Testing Results

Report:

- Commands executed.
- Actual results.
- Failed checks.
- Tests not executed.
- Reasons for incomplete verification.

### Manual Verification

Provide browser-based instructions for verifying the implemented functionality.

### Git Commands

Provide complete, copy-paste-ready commands for remaining operations:

- Branch creation, if not already completed.
- Staging.
- Committing.
- Pushing.
- Creating the pull request.
- Merging after explicit approval.
- Synchronizing local `main`.
- Cleaning up the completed branch.

Use actual branch names, changed files, commit messages, repository identifiers, and pull request numbers when available.

Clearly identify which repository each command applies to.

All commands must assume execution from the appropriate repository root unless explicitly stated otherwise.

Clearly distinguish completed operations from operations still requiring execution.

Do not present illustrative placeholders as completed operations.

### Pull Request Details

Provide:

- Pull request title.
- Complete pull request description.
- Base branch.
- Head branch.
- Related pull requests.
- Pull request URL, if created.
- Recommended merge order.

### Outstanding Concerns

Document limitations, risks, and unfinished work.

### Approval Status

Awaiting project owner review and approval.

Do not claim that tests passed, commits were created, branches were pushed, or pull requests were opened unless those actions were actually performed successfully.

## 24. Governing Principle

Every change must be isolated, understandable, testable, reviewable, and reversible.

Keep `main` stable.

Develop incrementally, test thoroughly, and never merge without explicit project owner approval.
