import type { Configuration } from "lint-staged";
export default {
  "*.{js,jsx,ts,tsx,json,jsonc,css,scss,md,mdx}": () => "bun fix",
  "**/*.{ts,tsx}": () => [
    "bun type",
    "bun run react-doctor:staged",
    "bun run fallow:audit:staged",
  ],
} satisfies Configuration;
