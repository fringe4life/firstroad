"use server";

import { APIError } from "better-auth";
import type { Route } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { returnServerError } from "next-safe-action";
import { email, examples, minLength, object, pipe, string } from "valibot";
import { userExists } from "@/features/auth/queries/user-exists";
import { auth } from "@/lib/auth";
import { formData } from "@/lib/form-data";
import { actionClient, failAuth } from "@/lib/safe-action";
import { signInOTPVerifyPath, verifyEmailOTPVerifyPath } from "@/path";
import { setCookieByKey } from "@/utils/cookies";

const emailSchema = object({
  email: pipe(
    string(),
    email(),
    minLength(1, "Email is required"),
    examples(["bob@gmail.com", "alice@yahoo.com", "john@protonmail.com"]),
  ),
});

const accountExists = async (userEmail: string): Promise<boolean> => {
  try {
    return await userExists(userEmail);
  } catch {
    returnServerError("Something went wrong");
  }
};

const sendEmailVerificationOTP = actionClient
  .inputSchema(formData(emailSchema))
  .stateAction(async ({ parsedInput }) => {
    const exists = await accountExists(parsedInput.email);

    try {
      if (exists) {
        await auth.api.sendVerificationOTP({
          body: {
            email: parsedInput.email,
            type: "email-verification",
          },
          headers: await headers(),
        });
      }
    } catch (error) {
      if (error instanceof APIError) {
        failAuth(emailSchema, error, parsedInput);
      }
      returnServerError("Something went wrong");
    }

    await setCookieByKey("toast", "Verification code sent to your email");
    const verifyUrl =
      `${verifyEmailOTPVerifyPath()}?email=${encodeURIComponent(parsedInput.email)}` as Route;
    redirect(verifyUrl);
  });

const sendSignInOTP = actionClient
  .inputSchema(formData(emailSchema))
  .stateAction(async ({ parsedInput }) => {
    const exists = await accountExists(parsedInput.email);

    try {
      if (exists) {
        await auth.api.sendVerificationOTP({
          body: {
            email: parsedInput.email,
            type: "sign-in",
          },
          headers: await headers(),
        });
      }
    } catch (error) {
      if (error instanceof APIError) {
        failAuth(emailSchema, error, parsedInput);
      }
      returnServerError("Something went wrong");
    }

    await setCookieByKey("toast", "Verification code sent to your email");
    const verifyUrl =
      `${signInOTPVerifyPath()}?email=${encodeURIComponent(parsedInput.email)}` as Route;
    redirect(verifyUrl);
  });

export { sendEmailVerificationOTP, sendSignInOTP };
