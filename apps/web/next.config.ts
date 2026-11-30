import withStylexTurbopack from "@stylexswc/nextjs-plugin/turbopack";
import type { NextConfig } from "next";
import { getStylexRsOptions } from "./stylex.config";

/**
 * Workaround: `apps/web` `dev` uses `bun next` (Node runtime), not `bun --bun next`.
 * Turbopack writes hashed `serverExternalPackages` aliases under `.next/dev/node_modules`
 * during the first request; Bun caches the failed resolve and every later request 500s.
 *
 * @remarks
 * Still required on bun@1.4.5 + next@16.4.6. Emptying `serverExternalPackages` does not
 * help — Next still auto-externalizes `pg`. `build`/`start` with `--bun` are OK when
 * aliases already exist after build. Drop when Bun no longer caches negative resolves
 * for late-created hashed aliases; re-verify cold `bun --bun next dev` + `/api/inngest`.
 *
 * @see https://github.com/oven-sh/bun/issues/25370 — open
 * @see https://github.com/vercel/next.js/issues/86866 — open
 * @see https://github.com/oven-sh/bun/pull/42781 — open; does not fix #25370 negative cache
 * @see https://github.com/fringe4life/firstroad/issues/81 — tracking
 */
const nextConfig = {
  cacheComponents: true,
  experimental: {
    cachedNavigations: true,
    // valibot has confirmed barrel file issues (GitHub #425)
    optimizePackageImports: ["valibot"],
    serverActions: {
      bodySizeLimit: "4mb",
    },
    turbopackRustReactCompiler: true,
    typedEnv: true,
    agentFeedback: true,
    agentUpgrade: "latest",
    turbopackGc: true,
    turbopackLazyDynamicImports: true,
    useTypeScriptCli: true,
    turbopackSharedRuntime: true,
  },
  logging: {
    browserToTerminal: true,
  },
  partialPrefetching: true,
  reactCompiler: true,
  transpilePackages: ["@astryxdesign/core", "@astryxdesign/theme-neutral"],
  typedRoutes: true,
} satisfies NextConfig;

export default withStylexTurbopack({
  rsOptions: {
    ...getStylexRsOptions(process.env.NODE_ENV !== "production"),
    include: ["src/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
  },
  stylexImports: ["@stylexjs/stylex"],
})(nextConfig);
