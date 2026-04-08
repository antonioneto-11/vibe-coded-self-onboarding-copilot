// Shim for svelte/elements — types only, no runtime values.
// Catalyst components import types from here (e.g. HTMLButtonAttributes).
// Vite can't resolve the types-only export in svelte's package.json, so
// we redirect it here. The empty export satisfies the import at runtime.
export {};
