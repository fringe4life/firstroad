"use client";

import { Text } from "@astryxdesign/core/Text";
import type { ComponentProps } from "react";
import { CheckboxField } from "@/components/form/checkbox-field";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";
import { TextField } from "@/components/form/text-field";
import { changePassword } from "@/features/password/actions/change-password-action";
import { useAppFormAction } from "@/hooks/use-app-form-action";
import { firstFieldError, formString } from "@/lib/form-data";

const ChangePasswordForm = () => {
  const { formAction, input, isPending, result } = useAppFormAction(
    changePassword,
    {
      toast: false,
    },
  );

  return (
    <Form action={formAction as ComponentProps<"form">["action"]}>
      <TextField
        defaultValue={formString(input, "currentPassword")}
        error={firstFieldError(result.validationErrors, "currentPassword")}
        htmlName="currentPassword"
        label="Current password"
        placeholder="••••••••"
        type="password"
      />
      <TextField
        defaultValue={formString(input, "newPassword")}
        error={firstFieldError(result.validationErrors, "newPassword")}
        htmlName="newPassword"
        label="New password"
        placeholder="At least 8 characters"
        type="password"
      />
      <TextField
        defaultValue={formString(input, "confirmPassword")}
        error={firstFieldError(result.validationErrors, "confirmPassword")}
        htmlName="confirmPassword"
        label="Confirm new password"
        placeholder="Re-enter new password"
        type="password"
      />
      <CheckboxField
        htmlName="revokeOtherSessions"
        label="Sign out other devices"
      />
      {typeof result.serverError === "string" ? (
        <Text type="supporting">{result.serverError}</Text>
      ) : null}
      <SubmitButton isPending={isPending} label="Update password" />
    </Form>
  );
};

export { ChangePasswordForm };
