// Disable SSR for the entire prototype app.
// This is a static SPA — all rendering happens in the browser.
// Lodash and other CJS packages don't resolve correctly under Vite SSR.
export const ssr = false;
