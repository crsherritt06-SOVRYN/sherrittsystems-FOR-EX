# Sentry Setup Guide

Sentry is our chosen platform for real-time error tracking and performance monitoring. This guide will walk you through setting up a Sentry account and integrating it into our application.

## 1. Create a Sentry Account
1. Navigate to [sentry.io](https://sentry.io/signup/).
2. Create a new account (or log in if you already have one).
3. Once logged in, create a new **Organization** (e.g., "Sherritt Systems") and a new **Project**.
4. Choose **React** as the platform for the project.

## 2. Install Sentry in the Project
Run the following command in the root directory of the application:

```bash
npm install @sentry/react
```

Alternatively, Sentry provides a wizard that will automatically configure your project:
```bash
npx @sentry/wizard@latest -i react
```

## 3. Configure Sentry
Initialize Sentry as early as possible in your application's lifecycle (usually in `src/main.tsx` or `src/index.tsx`).

```typescript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN, // Add this to your .env file
  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.replayIntegration(),
  ],
  // Performance Monitoring
  tracesSampleRate: 1.0, // Capture 100% of the transactions, reduce in production!
  // Session Replay
  replaysSessionSampleRate: 0.1, // Sample 10% of sessions. 
  replaysOnErrorSampleRate: 1.0, // Sample 100% of sessions where errors occur.
});
```

## 4. Environment Variables
Add your DSN to the `.env` file at the root of your project. **Do not commit this file.**

```env
VITE_SENTRY_DSN=your_sentry_dsn_here
```

## 5. Verify the Integration
To test that Sentry is working, you can deliberately throw an error somewhere in your UI:

```tsx
<button onClick={() => { throw new Error("This is a test Sentry error!"); }}>
  Test Sentry
</button>
```
Click the button and check your Sentry dashboard to ensure the error was captured.
