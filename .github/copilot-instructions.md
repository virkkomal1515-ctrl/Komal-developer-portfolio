# GitHub Copilot Workspace Instructions

## Core Tech Stack
- Frontend: React.js (v18+), TypeScript, Material UI (MUI v5)
- State Management: Redux Toolkit
- Testing: Jest, React Testing Library (`@testing-library/react`)
- Code Quality: ESLint, Prettier, SonarQube rules

## Code Conventions
- Always write functional React components using TypeScript with explicitly typed props (`interface Props`).
- Use async/await syntax for all REST API calls.
- Follow modular folder organization (`components/`, `hooks/`, `services/`, `types/`).
- Prefer Material UI components over raw HTML elements wherever applicable.
- Write accessible HTML (ARIA attributes where appropriate).

## Testing Rules
- For every new component, write corresponding unit tests using `@testing-library/react` and `Jest`.
- Use Test-Driven Development (TDD) best practices.
- Aim for 80%+ test coverage.