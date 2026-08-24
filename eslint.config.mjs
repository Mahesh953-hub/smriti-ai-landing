import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"

/**
 * Flat config (ESLint 9+). `next lint` no longer exists in Next 16, so lint runs
 * directly via `pnpm lint` → `eslint .`.
 */
export default defineConfig([
  ...nextVitals,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
])
