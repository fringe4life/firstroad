"use server";

import { headers } from "next/headers";
import { RedirectType, redirect } from "next/navigation";
import {
  email,
  examples,
  maxLength,
  minLength,
  object,
  pipe,
  string,
} from "valibot";
import { auth } from "@/lib/auth";
import { formData } from "@/lib/form-data";
import { actionClient, failAuth } from "@/lib/safe-action";
import { ticketsPath } from "@/path";

const signInSchema = object({
  email: pipe(
    string(),
    email(),
    minLength(1, "Email is required"),
    examples(["bob@gmail.com", "alice@yahoo.com", "john@protonmail.com"]),
    maxLength(191),
  ),
  password: pipe(string(), minLength(6), maxLength(191)),
});

const signin = actionClient
  .inputSchema(formData(signInSchema))
  .stateAction(async ({ parsedInput }) => {
    try {
      await auth.api.signInEmail({
        body: {
          email: parsedInput.email,
          password: parsedInput.password,
        },
        headers: await headers(),
      });
    } catch (error) {
      failAuth(signInSchema, error, parsedInput);
    }

    redirect(ticketsPath(), RedirectType.replace);
  });

export { signin };
