import {sveltekit} from '@sveltejs/kit/vite';
import {defineConfig} from 'vite';
import path from 'path';

// Pin shared packages to this project's node_modules so Catalyst components
// (which live in ./catalyst/) resolve to the same instances as the app code.
const nm = (pkg: string) => path.resolve('./node_modules', pkg);

export default defineConfig({
  server: {
    host: 'localhost',
    port: 5174,
    fs: {allow: ['.']}
  },
  resolve: {
    alias: {
      '@adobe/leonardo-contrast-colors': nm('@adobe/leonardo-contrast-colors'),
      'chroma-js':        nm('chroma-js'),
      'clsx':             nm('clsx'),
      'flowbite-svelte':  nm('flowbite-svelte'),
      'lodash':           nm('lodash'),
      'material-symbols': nm('material-symbols'),
      'tailwind-merge':   nm('tailwind-merge'),
      'tailwind-variants':  nm('tailwind-variants'),
      'uid':                nm('uid'),
      // svelte/elements is types-only; redirect to empty shim so Vite
      // doesn't error on components that do `import type { X } from 'svelte/elements'`
      'svelte/elements':    path.resolve('./src/shims/svelte-elements.ts')
    }
  },
  // Prevent esbuild from walking up the directory tree looking for a tsconfig.
  // Must be a JSON string — Vite only skips loadTsconfigJsonForFile when
  // tsconfigRaw is a string, not an object.
  esbuild: {
    tsconfigRaw: '{"compilerOptions":{"skipLibCheck":true,"verbatimModuleSyntax":true}}'
  },
  plugins: [sveltekit()]
});
