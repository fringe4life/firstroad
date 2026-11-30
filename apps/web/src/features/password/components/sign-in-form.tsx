"use client";

import { Text } from "@astryxdesign/core/Text";
import type { ComponentProps } from "react";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";
import { TextField } from "@/components/form/text-field";
import { signin } from "@/features/password/actions/signin-action";
import { useAppFormAction } from "@/hooks/use-app-form-action";
import { firstFieldError, formString } from "@/lib/form-data";

const SignInForm = () => {
  const { formAction, input, isPending, result } = useAppFormAction(signin);

  return (
    <Form action={formAction as ComponentProps<"form">["action"]}>
      <TextField
        defaultValue={formString(input, "email")}
        error={firstFieldError(result.validationErrors, "email")}
        htmlName="email"
        label="Email"
        placeholder="email"
        type="email"
      />
      <TextField
        defaultValue={formString(input, "password")}
        error={firstFieldError(result.validationErrors, "password")}
        htmlName="password"
        label="Password"
        placeholder="password"
        type="password"
      />
      {typeof result.serverError === "string" ? (
        <Text type="supporting">{result.serverError}</Text>
      ) : null}
      <SubmitButton isPending={isPending} label="Sign in" />
    </Form>
  );
};

export { SignInForm };
