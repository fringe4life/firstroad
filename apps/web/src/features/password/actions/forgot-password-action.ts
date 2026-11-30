"use server";

import { headers } from "next/headers";
import { email, maxLength, minLength, object, pipe, string } from "valibot";
import { auth } from "@/lib/auth";
import { formData } from "@/lib/form-data";
import { actionClient, failAuth } from "@/lib/safe-action";

const forgotPasswordSchema = object({
  email: pipe(
    string(),
    email(),
    minLength(1, "Email is required"),
    maxLength(191),
  ),
});

const forgotPassword = actionClient
  .inputSchema(formData(forgotPasswordSchema))
  .stateAction(async ({ parsedInput }) => {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const redirectTo = `${baseUrl}/reset-password`;

    try {
      await auth.api.requestPasswordReset({
        body: {
          email: parsedInput.email,
          redirectTo,
        },
        headers: await headers(),
      });
    } catch (error) {
      failAuth(forgotPasswordSchema, error, parsedInput);
    }

    return {
      message:
        "If an account with that email exists, a password reset link has been sent.",
    };
  });

export { forgotPassword };
