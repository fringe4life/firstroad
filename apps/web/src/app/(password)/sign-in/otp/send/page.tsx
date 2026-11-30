import { Link } from "@astryxdesign/core/Link";
import type { Metadata } from "next";
import { CardCompact } from "@/components/card-compact";
import { OTPSendForm } from "@/features/auth/components/otp-send-form";
import { signInPath } from "@/path";

export const metadata: Metadata = {
  description:
    "Enter your email address to receive a sign-in code for your First Road account.",
  title: "Sign In with OTP",
};

const SignInOTPSendPage = async () => (
  <CardCompact
    content={
      <OTPSendForm
        description="Enter your email address to receive a sign-in code"
        flow="sign-in"
        submitLabel="Send Sign-In Code"
        title="Sign In with OTP"
      />
    }
    description="Enter your email address to receive a sign-in code"
    footer={
      <Link color="secondary" href={signInPath()} type="supporting">
        Back to Sign In
      </Link>
    }
    title="Sign In with OTP"
  />
);

export default SignInOTPSendPage;
