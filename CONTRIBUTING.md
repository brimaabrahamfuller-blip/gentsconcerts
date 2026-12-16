# Contributing to GentsConcerts

Thank you for helping improve GentsConcerts, a Liberia-focused event discovery and ticketing platform.

GentsConcerts is proprietary software. Contributions are welcome for review, but the repository and its contents may not be copied, redistributed, or reused without written permission. Please read the [LICENSE](LICENSE) before contributing.

## Before you start

For a new feature or larger change, open an issue first so the scope can be discussed. Small documentation, accessibility, and bug-fix pull requests are welcome when they include a clear explanation and validation steps.

## Local setup

1. Fork or clone the repository.
2. Install the frontend dependencies:

   ```bash
   cd gentsconcerts-app
   npm install
   ```

3. Create `gentsconcerts-app/.env` with:

   ```text
   EXPO_PUBLIC_API_URL=https://gentsconcerts-backend.onrender.com/api
   ```

4. Start the Expo development server:

   ```bash
   npm start
   ```

   Press `w` to open the web build.

## Validation

Run the event-state tests before opening a pull request:

```bash
npm test
```

From the repository root, the equivalent command is:

```bash
npm --prefix gentsconcerts-app test
```

For frontend changes, also verify the production export when practical:

```bash
npm run build:web
```

## Branches and commits

Use a focused branch name such as:

- `fix/short-description`
- `feat/short-description`
- `docs/short-description`
- `test/short-description`

Keep commits small and describe the user-facing result. Do not commit secrets, local `.env` files, build output, or production credentials.

## Pull requests

Please include:

- What changed and why
- A link to the related issue, when applicable
- Screenshots or a short recording for visual changes
- Commands used to validate the change
- Any follow-up work that remains

Pull requests should preserve authentication boundaries, avoid unrelated refactors, and keep user-facing copy clear for Liberian event organizers and attendees.
