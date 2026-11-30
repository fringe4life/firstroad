"use client";

import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import type { ComponentProps } from "react";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";
import { TextField } from "@/components/form/text-field";
import { useAppFormAction } from "@/hooks/use-app-form-action";
import { firstFieldError, formString } from "@/lib/form-data";
import {
  verifyEmailVerificationOTP,
  verifySignInOTP,
} from "../actions/verify-otp-action";

type OtpVerifyFlow = "email-verification" | "sign-in";

export interface OTPVerifyFormProps {
  email: string;
  flow: OtpVerifyFlow;
  submitLabel: string;
}

const OTPVerifyForm = ({ flow, submitLabel, email }: OTPVerifyFormProps) => {
  const action =
    flow === "sign-in" ? verifySignInOTP : verifyEmailVerificationOTP;
  const { formAction, input, isPending, result } = useAppFormAction(action, {
    toast: false,
  });

  return (
    <Form action={formAction as ComponentProps<"form">["action"]}>
      <VStack gap={4}>
        <Text type="supporting">Code sent to: {email}</Text>
        <TextField
          defaultValue={formString(input, "otp")}
          error={firstFieldError(result.validationErrors, "otp")}
          htmlName="otp"
          isRequired
          label="Verification Code"
          placeholder="6-digit code"
        />
        <input name="email" type="hidden" value={email} />
        {typeof result.serverError === "string" ? (
          <Text type="supporting">{result.serverError}</Text>
        ) : null}
        <SubmitButton isPending={isPending} label={submitLabel} />
      </VStack>
    </Form>
  );
};

export { OTPVerifyForm };
