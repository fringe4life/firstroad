"use server";

import { headers } from "next/headers";
import {
  forward,
  maxLength,
  minLength,
  object,
  partialCheck,
  pipe,
  string,
} from "valibot";
import { auth } from "@/lib/auth";
import { formData } from "@/lib/form-data";
import { actionClient, failAuth } from "@/lib/safe-action";

const resetPasswordSchema = pipe(
  object({
    confirmPassword: pipe(
      string(),
      minLength(1, "Please confirm your password"),
    ),
    password: pipe(
      string(),
      minLength(6, "Password must be at least 6 characters"),
      maxLength(191),
    ),
    token: pipe(string(), minLength(1, "Token is required")),
  }),
  forward(
    partialCheck(
      [["password"], ["confirmPassword"]],
      (data) => data.password === data.confirmPassword,
      "Passwords don't match",
    ),
    ["confirmPassword"],
  ),
);

const resetPassword = actionClient
  .inputSchema(formData(resetPasswordSchema))
  .stateAction(async ({ parsedInput }) => {
    try {
      await auth.api.resetPassword({
        body: {
          newPassword: parsedInput.password,
          token: parsedInput.token,
        },
        headers: await headers(),
      });
    } catch (error) {
      failAuth(resetPasswordSchema, error, parsedInput);
    }

    return {
      message:
        "Password has been reset successfully. You can now sign in with your new password.",
    };
  });

export { resetPassword };
