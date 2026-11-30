"use client";

import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import type { ComponentProps } from "react";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";
import { TextField } from "@/components/form/text-field";
import { useAppFormAction } from "@/hooks/use-app-form-action";
import { firstFieldError, formString } from "@/lib/form-data";
import {
  sendEmailVerificationOTP,
  sendSignInOTP,
} from "../actions/send-otp-action";

type OtpSendFlow = "email-verification" | "sign-in";

interface OTPSendFormProps {
  description: string;
  flow: OtpSendFlow;
  submitLabel: string;
  title: string;
}

const OTPSendForm = ({
  flow,
  title,
  description,
  submitLabel,
}: OTPSendFormProps) => {
  const action = flow === "sign-in" ? sendSignInOTP : sendEmailVerificationOTP;
  const { formAction, input, isPending, result } = useAppFormAction(action, {
    toast: false,
  });

  return (
    <Form action={formAction as ComponentProps<"form">["action"]}>
      <VStack gap={4}>
        <VStack gap={1}>
          <Heading level={1}>{title}</Heading>
          <Text type="supporting">{description}</Text>
        </VStack>
        <TextField
          defaultValue={formString(input, "email")}
          error={firstFieldError(result.validationErrors, "email")}
          htmlName="email"
          isRequired
          label="Email"
          placeholder="Enter your email"
          type="email"
        />
        {typeof result.serverError === "string" ? (
          <Text type="supporting">{result.serverError}</Text>
        ) : null}
        <SubmitButton isPending={isPending} label={submitLabel} />
      </VStack>
    </Form>
  );
};

export { OTPSendForm };
