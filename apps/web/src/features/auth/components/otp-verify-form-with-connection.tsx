import type { Route } from "next";
import { connection } from "next/dist/server/request/connection";
import { redirect } from "next/navigation";
import type { EmailSearchParams } from "../types";
import type { OTPVerifyFormProps } from "./otp-verify-form";
import { OTPVerifyForm } from "./otp-verify-form";

interface OtpVerifyFormWithConnectionProps
  extends Omit<OTPVerifyFormProps, "email">,
    EmailSearchParams {
  redirectPathWhenNoEmail: Route;
}

const OtpVerifyFormWithConnection = async ({
  flow,
  searchParams,
  submitLabel,
  redirectPathWhenNoEmail,
}: OtpVerifyFormWithConnectionProps) => {
  await connection();
  const { email } = await searchParams;
  if (!email) {
    redirect(redirectPathWhenNoEmail);
  }
  return <OTPVerifyForm email={email} flow={flow} submitLabel={submitLabel} />;
};

export { OtpVerifyFormWithConnection };
