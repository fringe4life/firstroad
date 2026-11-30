import { Link } from "@astryxdesign/core/Link";
import type { Metadata } from "next";
import { CardCompact } from "@/components/card-compact";
import { Suspend } from "@/components/suspend";
import { OtpVerifyFormWithConnection } from "@/features/auth/components/otp-verify-form-with-connection";
import { OtpVerifyFormSkeleton } from "@/features/auth/components/skeletons/otp-verify-form-skeleton";
import type { EmailSearchParams } from "@/features/auth/types";
import { signInPath } from "@/path";

export const metadata: Metadata = {
  description:
    "Enter the sign-in code sent to your email to access your First Road account.",
  title: "Sign In with OTP",
};

const SignInOTPVerifyPage = ({ searchParams }: EmailSearchParams) => (
  <CardCompact
    content={
      <Suspend fallback={<OtpVerifyFormSkeleton />}>
        <OtpVerifyFormWithConnection
          flow="sign-in"
          redirectPathWhenNoEmail={signInPath()}
          searchParams={searchParams}
          submitLabel="Sign In"
        />
      </Suspend>
    }
    description="Enter the sign-in code sent to your email"
    footer={
      <Link color="secondary" href={signInPath()} type="supporting">
        Back to Sign In
      </Link>
    }
    title="Sign In with OTP"
  />
);

export default SignInOTPVerifyPage;
