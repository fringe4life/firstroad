"use client";

import { Text } from "@astryxdesign/core/Text";
import type { ComponentProps } from "react";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";
import { TextField } from "@/components/form/text-field";
import { signup } from "@/features/password/actions/signup-action";
import { useAppFormAction } from "@/hooks/use-app-form-action";
import { firstFieldError, formString } from "@/lib/form-data";

const SignUpForm = () => {
  const { formAction, input, isPending, result } = useAppFormAction(signup, {
    toast: false,
  });

  return (
    <Form action={formAction as ComponentProps<"form">["action"]}>
      <TextField
        defaultValue={formString(input, "name")}
        error={firstFieldError(result.validationErrors, "name")}
        htmlName="name"
        label="Name"
        placeholder="Enter your name"
      />
      <TextField
        defaultValue={formString(input, "email")}
        error={firstFieldError(result.validationErrors, "email")}
        htmlName="email"
        label="Email"
        placeholder="Enter your email"
        type="email"
      />
      <TextField
        defaultValue={formString(input, "password")}
        error={firstFieldError(result.validationErrors, "password")}
        htmlName="password"
        label="Password"
        placeholder="Enter your password"
        type="password"
      />
      <TextField
        defaultValue={formString(input, "confirmPassword")}
        error={firstFieldError(result.validationErrors, "confirmPassword")}
        htmlName="confirmPassword"
        label="Confirm Password"
        placeholder="Confirm your password"
        type="password"
      />
      {typeof result.serverError === "string" ? (
        <Text type="supporting">{result.serverError}</Text>
      ) : null}
      <SubmitButton isPending={isPending} label="Sign up" />
    </Form>
  );
};

export { SignUpForm };
