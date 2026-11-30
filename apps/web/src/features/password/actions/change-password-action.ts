"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  forward,
  literal,
  minLength,
  object,
  optional,
  partialCheck,
  pipe,
  string,
  transform,
  union,
} from "valibot";
import { auth } from "@/lib/auth";
import { formData } from "@/lib/form-data";
import { inngest } from "@/lib/inngest";
import { authedAction, failAuth } from "@/lib/safe-action";
import { accountProfilePath } from "@/path";
import { setCookieByKey } from "@/utils/cookies";

const changePasswordSchema = pipe(
  object({
    confirmPassword: pipe(
      string(),
      minLength(8, "Please confirm your password"),
    ),
    currentPassword: pipe(
      string(),
      minLength(8, "Current password is required"),
    ),
    newPassword: pipe(
      string(),
      minLength(8, "Password must be at least 8 characters"),
    ),
    revokeOtherSessions: pipe(
      optional(union([literal("on"), literal("off")])),
      transform((value) => {
        if (value === "on") {
          return true;
        }
        if (value === "off") {
          return false;
        }
        return false;
      }),
    ),
  }),
  forward(
    partialCheck(
      [["newPassword"], ["confirmPassword"]],
      (data) => data.newPassword === data.confirmPassword,
      "Passwords do not match",
    ),
    ["confirmPassword"],
  ),
  forward(
    partialCheck(
      [["currentPassword"], ["newPassword"]],
      (data) => data.currentPassword !== data.newPassword,
      "New password must be different from current password",
    ),
    ["newPassword"],
  ),
);

const changePassword = authedAction()
  .inputSchema(formData(changePasswordSchema))
  .stateAction(async ({ parsedInput, ctx }) => {
    const { confirmPassword: _confirmPassword, ...changePasswordBody } =
      parsedInput;

    try {
      await auth.api.changePassword({
        body: changePasswordBody,
        headers: await headers(),
      });

      await inngest.send({
        data: { email: ctx.user.email, userName: ctx.user.name },
        name: "password.changed",
      });
    } catch (error) {
      failAuth(changePasswordSchema, error, parsedInput);
    }

    await setCookieByKey("toast", "Password successfully changed");
    redirect(accountProfilePath());
  });

export { changePassword };
