import { Link } from "@astryxdesign/core/Link";
import type { Metadata } from "next";
import { CardCompact } from "@/components/card-compact";
import { OTPSendForm } from "@/features/auth/components/otp-send-form";
import { verifyEmailOTPSendPath } from "@/path";

export const metadata: Metadata = {
  description:
    "Enter your email address to receive a verification code for your First Road account.",
  title: "Verify Your Email",
};

const VerifyEmailOTPSendPage = () => (
  <CardCompact
    content={
      <OTPSendForm
        description="Enter your email address to receive a verification code"
        flow="email-verification"
        submitLabel="Send Verification Code"
        title="Verify Your Email"
      />
    }
    description="Enter your email address to receive a verification code"
    footer={
      <Link color="secondary" href={verifyEmailOTPSendPath()} type="supporting">
        Back to Email Verification
      </Link>
    }
    title="Verify Your Email"
  />
);

export default VerifyEmailOTPSendPage;
