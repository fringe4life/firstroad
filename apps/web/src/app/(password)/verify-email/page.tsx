import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import type { Metadata } from "next";
import { CardCompact } from "@/components/card-compact";
import { verifyEmailOTPSendPath } from "@/path";

export const metadata: Metadata = {
  description:
    "Check your email for a verification link to activate your First Road account.",
  title: "Verify your email",
};

const VerifyEmailPage = () => (
  <CardCompact
    content={
      <Text type="supporting">
        Click the link in the email to verify your account and continue.
      </Text>
    }
    description="We&apos;ve sent a verification link to your email address."
    footer={
      <Link
        color="secondary"
        hasUnderline
        href={verifyEmailOTPSendPath()}
        type="supporting"
      >
        Prefer a code instead? Verify with a one-time code.
      </Link>
    }
    title="Check your email"
  />
);

export default VerifyEmailPage;
