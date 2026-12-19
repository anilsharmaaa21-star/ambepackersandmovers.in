/**
 * Tailwind CSS v4 through PostCSS, so it works with both bundlers.
 *
 * Production builds use Webpack (`next build --webpack` in package.json): the Hostinger build server's
 * glibc is too old for Next's native SWC binary (needs GLIBC 2.29), so Next falls back to WASM bindings,
 * and Turbopack cannot run on WASM. `next dev` keeps Turbopack and reads this same file.
 */
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
