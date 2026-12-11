import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

export default {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter({ fallback: undefined }),
    // GitHub Pages serves the catalog from /operandai-design-system; locally BASE_PATH is unset.
    paths: { base: process.env.BASE_PATH ?? '' }
  }
};
