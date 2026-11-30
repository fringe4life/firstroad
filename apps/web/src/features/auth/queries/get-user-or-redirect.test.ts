import { expect, mock, test } from "bun:test";
import type { User, UserProp } from "@/features/auth/types";

let session: UserProp = { hasUser: false, user: null };
let organisations: { id: string }[] = [];

mock.module("next/navigation", () => ({
  redirect: (path: string) => {
    throw new Error(`REDIRECT:${path}`);
  },
}));

mock.module("@/features/auth/queries/get-user", () => ({
  getUser: async () => session,
}));

mock.module(
  "@/features/organisation/queries/get-organisations-for-user",
  () => ({
    getOrganisationByUser: async () => organisations,
  }),
);

const { getUserOrRedirect } = await import(
  "@/features/auth/queries/get-user-or-redirect"
);

const signedInUser = {
  activeOrganizationId: "org-1",
  emailVerified: true,
  id: "user-1",
} as User;

const redirectPath = async (run: () => Promise<unknown>): Promise<string> => {
  try {
    await run();
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("REDIRECT:")) {
      return error.message.slice("REDIRECT:".length);
    }
    throw error;
  }
  throw new Error("expected a redirect");
};

test("sends a signed-out visitor to sign in", async () => {
  session = { hasUser: false, user: null };
  expect(await redirectPath(() => getUserOrRedirect())).toBe("/sign-in");
});

test("sends an unverified user to the email code page", async () => {
  session = {
    hasUser: true,
    user: { ...signedInUser, emailVerified: false },
  };
  organisations = [{ id: "org-1" }];
  expect(await redirectPath(() => getUserOrRedirect())).toBe(
    "/verify-email/otp/send",
  );
});

test("sends a user with no organisation to onboarding", async () => {
  session = { hasUser: true, user: signedInUser };
  organisations = [];
  expect(await redirectPath(() => getUserOrRedirect())).toBe("/onboarding");
});

test("sends a user with no active organisation to the picker", async () => {
  session = {
    hasUser: true,
    user: { ...signedInUser, activeOrganizationId: "" },
  };
  organisations = [{ id: "org-1" }];
  expect(await redirectPath(() => getUserOrRedirect())).toBe(
    "/onboarding/select-active-organisation",
  );
});

test("returns the user when every check passes", async () => {
  session = { hasUser: true, user: signedInUser };
  organisations = [{ id: "org-1" }];
  await expect(getUserOrRedirect()).resolves.toBe(session.user);
});

test("skips the email check when the caller turns it off", async () => {
  session = {
    hasUser: true,
    user: { ...signedInUser, emailVerified: false },
  };
  organisations = [{ id: "org-1" }];
  await expect(getUserOrRedirect({ checkEmailVerified: false })).resolves.toBe(
    session.user,
  );
});
