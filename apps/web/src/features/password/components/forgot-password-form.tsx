"use client";

import { Text } from "@astryxdesign/core/Text";
import type { ComponentProps } from "react";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";
import { TextField } from "@/components/form/text-field";
import { forgotPassword } from "@/features/password/actions/forgot-password-action";
import { useAppFormAction } from "@/hooks/use-app-form-action";
import { firstFieldError, formString } from "@/lib/form-data";

const ForgotPasswordForm = () => {
  const { formAction, input, isPending, result } =
    useAppFormAction(forgotPassword);

  return (
    <Form action={formAction as ComponentProps<"form">["action"]}>
      <TextField
        defaultValue={formString(input, "email")}
        error={firstFieldError(result.validationErrors, "email")}
        htmlName="email"
        label="Email"
        placeholder="Enter your email address"
        type="email"
      />
      {typeof result.serverError === "string" ? (
        <Text type="supporting">{result.serverError}</Text>
      ) : null}
      <SubmitButton isPending={isPending} label="Send Reset Link" />
    </Form>
  );
};

export { ForgotPasswordForm };
