/** Resolve a /public path against Vite's base (so static preview builds with base "./" still find files). */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
