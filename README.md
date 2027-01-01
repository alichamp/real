# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# Cloud forms on Vercel (Supabase)

The `reviews` and `inquiries` forms use Supabase in production. To connect a project:

1. Create a Supabase project and open its SQL Editor.
2. Run [`supabase/schema.sql`](./supabase/schema.sql). Reviews are publicly readable; reviews and inquiries can be inserted by anonymous visitors. Inquiry rows are not readable through the public API.
3. Copy the Project URL and publishable key from the Supabase project’s Connect dialog.
4. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` to the Vercel project’s Environment Variables for Production and Preview, then redeploy.

For local development, put the same values in `.env.local`. Without Supabase settings, development falls back to `json-server` on port 3001. The production app does not call localhost.

Use only the Supabase publishable key in these `VITE_` variables. Never put a secret or service role key in frontend variables.

See [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys) and [Vercel environment variables](https://vercel.com/docs/environment-variables/managing-environment-variables).
