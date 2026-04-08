import adapter from '@sveltejs/adapter-static';
import {vitePreprocess} from '@sveltejs/vite-plugin-svelte';
import {preprocessMeltUI, sequence} from '@melt-ui/pp';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: sequence([vitePreprocess(), preprocessMeltUI()]),
  kit: {
    adapter: adapter({
      strict: false,
      fallback: 'index.html'
    }),
    alias: {
      Catalyst:   './catalyst',
      Components: './frontend-components',
      Utility:    './frontend-utility',
      Ui:         './frontend-components/ui',
      Types:      './frontend-types',
      Fixtures:   './fixtures'
    }
  }
};

export default config;
