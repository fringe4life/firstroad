"use server";

import { headers } from "next/headers";
import { RedirectType, redirect } from "next/navigation";
import {
  email,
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
import { verifyEmailPath } from "@/path";
import { setCookieByKey } from "@/utils/cookies";

const signUpSchema = pipe(
  object({
    confirmPassword: pipe(
      string(),
      minLength(1, "Please confirm your password"),
    ),
    email: pipe(
      string(),
      email(),
      minLength(1, "Email is required"),
      maxLength(191),
    ),
    name: pipe(string(), minLength(1, "Name is required"), maxLength(191)),
    password: pipe(string(), minLength(6), maxLength(191)),
  }),
  forward(
    partialCheck(
      [["password"], ["confirmPassword"]],
      (input) => input.password === input.confirmPassword,
      "Passwords don't match",
    ),
    ["confirmPassword"],
  ),
);

const signup = actionClient
  .inputSchema(formData(signUpSchema))
  .stateAction(async ({ parsedInput }) => {
    try {
      await auth.api.signUpEmail({
        body: {
          email: parsedInput.email,
          name: parsedInput.name,
          password: parsedInput.password,
        },
        headers: await headers(),
      });
    } catch (error) {
      failAuth(signUpSchema, error, parsedInput);
    }

    await setCookieByKey("toast", "Signed up successfully");
    redirect(verifyEmailPath(), RedirectType.replace);
  });

export { signup };
