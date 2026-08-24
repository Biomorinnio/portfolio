import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// On GitHub Actions, GITHUB_REPOSITORY is "owner/repo". A user/org page
// (owner.github.io) is served from the domain root, while a project page
// (owner.github.io/repo) needs the repo name as the base path.
const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const isProjectPage = process.env.GITHUB_ACTIONS === 'true' && repoName && !repoName.endsWith('.github.io');

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: isProjectPage ? `/${repoName}/` : '/',
});
