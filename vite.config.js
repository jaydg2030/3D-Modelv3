import { defineConfig } from 'vite';

// base '' keeps asset URLs relative so the build works at any GitHub Pages
// subpath (https://<user>.github.io/<repo>/) without per-repo configuration.
export default defineConfig({
  base: '',
});
