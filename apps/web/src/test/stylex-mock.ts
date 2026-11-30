import { mock } from "bun:test";
import { Window } from "happy-dom";

const dom = new Window({ url: "http://localhost:3000" });
const domGlobals = [
  "cancelAnimationFrame",
  "CSS",
  "DocumentFragment",
  "Element",
  "getComputedStyle",
  "HTMLElement",
  "IntersectionObserver",
  "MutationObserver",
  "navigator",
  "Node",
  "requestAnimationFrame",
  "ResizeObserver",
  "SVGElement",
] as const;

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

Object.assign(globalThis, {
  document: dom.document,
  window: dom,
});

for (const name of domGlobals) {
  const value = dom[name];
  Object.assign(globalThis, {
    [name]:
      typeof value === "function"
        ? (value as (...args: never[]) => unknown).bind(dom)
        : value,
  });
}

const testEnv = {
  BETTER_AUTH_SECRET: "test-secret",
  DATABASE_URL: "postgres://localhost:5432/firstroad_test",
  GITHUB_CLIENT_ID: "test-client",
  GITHUB_CLIENT_SECRET: "test-secret",
  NEXT_PUBLIC_APP_URL: "http://localhost:3000",
  NEXT_PUBLIC_RESEND_FROM: "Test <test@example.com>",
  NEXT_PUBLIC_SESSION_COOKIE_NAME: "session",
  RESEND_API_KEY: "re_test",
  S3_ACCESS_KEY_ID: "test-key",
  S3_BUCKET: "test-bucket",
  S3_ENDPOINT: "http://localhost:9000",
  S3_REGION: "us-east-1",
  S3_SECRET_ACCESS_KEY: "test-secret",
} as const;

for (const [key, value] of Object.entries(testEnv)) {
  if (!process.env[key]) {
    process.env[key] = value;
  }
}

mock.module("server-only", () => ({}));

mock.module("@stylexjs/stylex", () => ({
  create: (styles: unknown) => styles,
  defineConsts: (values: unknown) => values,
  defineVars: (values: unknown) => values,
  keyframes: (frames: unknown) => frames,
  props: () => ({}),
}));
