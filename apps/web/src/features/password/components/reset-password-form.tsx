"use client";

import { Text } from "@astryxdesign/core/Text";
import type { ComponentProps } from "react";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";
import { TextField } from "@/components/form/text-field";
import { resetPassword } from "@/features/password/actions/reset-password-action";
import { useAppFormAction } from "@/hooks/use-app-form-action";
import { firstFieldError, formString } from "@/lib/form-data";

interface ResetPasswordFormProps {
  token: string;
}

const ResetPasswordForm = ({ token }: ResetPasswordFormProps) => {
  const { formAction, input, isPending, result } =
    useAppFormAction(resetPassword);

  return (
    <Form action={formAction as ComponentProps<"form">["action"]}>
      <input name="token" type="hidden" value={token} />
      <TextField
        defaultValue={formString(input, "password")}
        error={firstFieldError(result.validationErrors, "password")}
        htmlName="password"
        label="New Password"
        placeholder="Enter your new password"
        type="password"
      />
      <TextField
        defaultValue={formString(input, "confirmPassword")}
        error={firstFieldError(result.validationErrors, "confirmPassword")}
        htmlName="confirmPassword"
        label="Confirm New Password"
        placeholder="Confirm your new password"
        type="password"
      />
      {typeof result.serverError === "string" ? (
        <Text type="supporting">{result.serverError}</Text>
      ) : null}
      <SubmitButton isPending={isPending} label="Reset Password" />
    </Form>
  );
};

export { ResetPasswordForm };
