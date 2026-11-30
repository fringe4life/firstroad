import { Link } from "@astryxdesign/core/Link";
import type { Metadata } from "next";
import { connection } from "next/server";
import { CardCompact } from "@/components/card-compact";
import { Suspend } from "@/components/suspend";
import { ResetPasswordForm } from "@/features/password/components/reset-password-form";
import { ResetPasswordFormSkeleton } from "@/features/password/components/skeletons/reset-password-form-skeleton";
import { signInPath } from "@/path";

export const instant = false;

export const metadata: Metadata = {
  description:
    "Set a new password for your First Road account. Enter your new password below.",
  title: "Reset Password",
};

interface ResetPasswordFormProps {
  tokenPromise: PageProps<"/reset-password/[token]">["params"];
}

const SuspendResetPasswordForm = async ({
  tokenPromise,
}: ResetPasswordFormProps) => {
  await connection();
  const { token } = await tokenPromise;
  return <ResetPasswordForm token={token} />;
};

const ResetPasswordPage = ({
  params,
}: PageProps<"/reset-password/[token]">) => (
  <CardCompact
    content={
      <Suspend fallback={<ResetPasswordFormSkeleton />}>
        <SuspendResetPasswordForm tokenPromise={params} />
      </Suspend>
    }
    description="Enter your new password below"
    footer={
      <Link color="secondary" href={signInPath()} type="supporting">
        Back to Sign In
      </Link>
    }
    title="Reset Password"
  />
);

export default ResetPasswordPage;
