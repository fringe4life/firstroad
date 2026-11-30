import type { ReactDoctorConfig } from "react-doctor/api";

export default {
  deadCode: false,
  ignore: {
    overrides: [
      {
        files: ["src/app/@auth/**"],
        rules: ["react-doctor/nextjs-missing-metadata"],
      },
      {
        files: ["src/app/(password)/sign-out/**"],
        rules: ["react-doctor/nextjs-missing-metadata"],
      },
      {
        files: ["src/components/ui/**"],
        rules: [
          "react-doctor/no-multi-comp",
          "react-doctor/label-has-associated-control",
        ],
      },
      /**
       * Workaround: ignore locale-in-render on ClientDateValue. The rule does
       * not treat `use(browser())` as an SSR bailout, so it flags
       * `toLocaleString` even though the server never renders that text.
       *
       * @remarks
       * Still required on `react-doctor@0.9.23`.
       * Drop when upstream treats `use(browser())` as a client-only guard
       * on React 19.3+; re-verify with `bun run react-doctor` on
       * `client-date-value.tsx`.
       *
       * @see https://github.com/millionco/react-doctor/issues/2734 — open
       * @see https://react.dev/reference/react-dom/browser
       * @see https://github.com/fringe4life/firstroad/issues/88 — tracking
       */
      {
        files: ["src/components/client-date-value.tsx"],
        rules: ["react-doctor/no-locale-format-in-render"],
      },
      {
        files: ["package.json"],
        rules: ["socket/low-supply-chain-score"],
      },
    ],
    rules: [
      "react-doctor/only-export-components",
      "react-doctor/server-auth-actions",
    ],
  },
  rootDir: "apps/web",
  scope: "full",
  serverAuthFunctionNames: [
    "getUser",
    "getUserOrRedirect",
    "getAdminOwnerOrRedirect",
  ],
  share: false,
  verbose: true,
} satisfies ReactDoctorConfig;
