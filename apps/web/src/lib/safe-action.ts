import { APIError } from "better-auth";
import {
  createSafeActionClient,
  returnServerError,
  returnValidationErrors,
} from "next-safe-action";
import type { GetUserRedirectOptions } from "@/features/auth/queries/get-user-or-redirect";
import { getUserOrRedirect } from "@/features/auth/queries/get-user-or-redirect";

const PASSWORD_ERROR_REGEX = /PASSWORD/iu;

type FieldErrors = Record<string, { _errors: string[] }>;

type AuthSchema = Parameters<typeof returnValidationErrors>[0];

const passwordFieldForError = (
  code: string | undefined,
  payload?: Record<string, unknown>,
): string | undefined => {
  if (!(code && PASSWORD_ERROR_REGEX.test(code))) {
    return;
  }
  if (code === "INVALID_PASSWORD" && payload && "currentPassword" in payload) {
    return "currentPassword";
  }
  if (payload && "newPassword" in payload) {
    return "newPassword";
  }
  return "password";
};

/**
 * Map a Better Auth APIError onto a field when we know which input caused it.
 * Re-throws anything else, including Next.js redirect errors.
 */
const failAuth = (
  schema: AuthSchema,
  error: unknown,
  payload?: Record<string, unknown>,
): never => {
  if (!(error instanceof APIError)) {
    throw error;
  }

  const message = error.body?.message ?? "Authentication error";
  const field = passwordFieldForError(error.body?.code, payload);
  if (!field) {
    returnServerError(message);
  }

  const errors: FieldErrors = { [field]: { _errors: [message] } };
  returnValidationErrors(schema, errors);
};

const actionClient = createSafeActionClient({
  handleServerError(error) {
    if (error instanceof APIError) {
      return error.body?.message ?? "Authentication error";
    }
    console.error("Action error:", error);
    return "Something went wrong. Please try again.";
  },
});

/** Session is required. Redirects from `getUserOrRedirect` propagate. */
const authedAction = (options?: GetUserRedirectOptions) =>
  actionClient.use(async ({ next }) => {
    const user = await getUserOrRedirect(options);
    return next({ ctx: { user } });
  });

export { actionClient, authedAction, failAuth };
