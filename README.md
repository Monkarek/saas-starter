# SaaS Starter Template

A Next.js 16 starter template for building SaaS applications. Includes authentication, database integration, and internationalization out of the box.

## Tech Stack

### Core
- **[Next.js 16](https://nextjs.org/)** - React framework with App Router
- **[React 19](https://react.dev/)** - Library for building user interfaces
- **[TypeScript](https://www.typescriptlang.org/)** - Static type definitions for JavaScript
- **[Bun](https://bun.sh/)** - Fast JavaScript runtime and package manager

### UI
- **[Tailwind CSS v4](https://tailwindcss.com/)** - Utility-first CSS styling framework
- **[Shadcn/ui](https://ui.shadcn.com/)** - Re-usable components built with Radix UI
- **[Lucide Icons](https://lucide.dev/)** - Clean and consistent icon library
- **[next-intl](https://next-intl-docs.vercel.app/)** - Internationalization for Next.js apps

### Backend & Data
- **[Better Auth](https://better-auth.com/)** - Comprehensive authentication and session management
- **[Drizzle ORM](https://orm.drizzle.team/)** - Type-safe database ORM
- **[Turso](https://turso.tech/)** - Edge-ready distributed SQLite database
- **[Resend](https://resend.com/)** - Email API for developers
- **[Zod](https://zod.dev/)** - TypeScript schema validation library

### Tools
- **[PostHog](https://posthog.com/)** - Product analytics and feature flags
- **[Husky](https://typicode.github.io/husky/)** - Git hooks for code quality
- **[Lint-staged](https://github.com/lint-staged/lint-staged)** - Run linters on git staged files

## Using this Template

1. **Clone the repository**

   ```bash
   git clone <repo-url> my-saas-app
   cd my-saas-app
   ```

2. **Install dependencies**

   ```bash
   bun install
   ```

3. **Configure Environment**

   Copy the example environment file:
   
   ```bash
   cp .env.example .env
   ```

   Fill in the required variables in `.env`:
   - `BETTER_AUTH_SECRET`: Generate a secret for session management.
   - `BETTER_AUTH_URL`: Your base URL (e.g., `http://localhost:3000`).
   - `TURSO_DATABASE_URL` & `TURSO_AUTH_TOKEN`: Your database credentials.
   - `RESEND_API_KEY`: Your email service API key.

4. **Setup Database**

   Push the schema to your database:

   ```bash
   bunx drizzle-kit push
   ```

5. **Start Development**

   ```bash
   bun dev
   ```

## Project Structure

```
├── src
│   ├── app          # App Router pages and layouts
│   ├── components   # UI components
│   ├── db           # Database schema and migrations
│   ├── lib          # Utilities and configuration
│   └── messages     # Translation files
├── public           # Static assets
└── ...
```

## License

This project is open source and available under the [MIT License](LICENSE).
