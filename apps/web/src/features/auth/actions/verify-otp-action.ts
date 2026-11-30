"use server";

import { APIError } from "better-auth";
import { headers } from "next/headers";
import { RedirectType, redirect } from "next/navigation";
import { returnServerError } from "next-safe-action";
import {
  email,
  examples,
  length,
  minLength,
  object,
  pipe,
  regex,
  string,
} from "valibot";
import { auth } from "@/lib/auth";
import { formData } from "@/lib/form-data";
import { actionClient, failAuth } from "@/lib/safe-action";
import { accountProfilePath, ticketsPath } from "@/path";
import { setCookieByKey } from "@/utils/cookies";
import { userExists } from "../queries/user-exists";

const otpSchema = object({
  email: pipe(string(), email(), minLength(1, "Email is required")),
  otp: pipe(
    string(),
    length(6, "OTP must be exactly 6 digits"),
    regex(/^\d{6}$/u, "OTP must contain only numbers"),
    examples(["123456", "789012"]),
  ),
});

const accountExists = async (userEmail: string): Promise<boolean> => {
  try {
    return await userExists(userEmail);
  } catch {
    returnServerError("Something went wrong");
  }
};

const verifyEmailVerificationOTP = actionClient
  .inputSchema(formData(otpSchema))
  .stateAction(async ({ parsedInput }) => {
    const exists = await accountExists(parsedInput.email);
    if (!exists) {
      returnServerError("Something went wrong");
    }

    try {
      await auth.api.verifyEmailOTP({
        body: {
          email: parsedInput.email,
          otp: parsedInput.otp,
        },
        headers: await headers(),
      });
    } catch (error) {
      if (error instanceof APIError) {
        failAuth(otpSchema, error, parsedInput);
      }
      returnServerError("Something went wrong verifying your email");
    }

    await setCookieByKey("toast", "Email verified successfully");
    redirect(accountProfilePath(), RedirectType.replace);
  });

const verifySignInOTP = actionClient
  .inputSchema(formData(otpSchema))
  .stateAction(async ({ parsedInput }) => {
    const exists = await accountExists(parsedInput.email);
    if (!exists) {
      returnServerError("Something went wrong");
    }

    try {
      await auth.api.signInEmailOTP({
        body: {
          email: parsedInput.email,
          otp: parsedInput.otp,
        },
        headers: await headers(),
      });
    } catch (error) {
      if (error instanceof APIError) {
        failAuth(otpSchema, error, parsedInput);
      }
      returnServerError("Something went wrong");
    }

    await setCookieByKey("toast", "Signed in successfully");
    redirect(ticketsPath(), RedirectType.replace);
  });

export { verifyEmailVerificationOTP, verifySignInOTP };
