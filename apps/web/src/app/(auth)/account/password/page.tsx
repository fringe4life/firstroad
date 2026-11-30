import { VStack } from "@astryxdesign/core/VStack";
import type { Metadata } from "next";
import { connection } from "next/server";
import { CardCompact } from "@/components/card-compact";
import { getUserOrRedirect } from "@/features/auth/queries/get-user-or-redirect";
import { ChangePasswordForm } from "@/features/password/components/change-password-form";
import { PasswordHeading } from "@/features/password/components/password-heading";

export const metadata: Metadata = {
  description: "Change your First Road account password securely.",
  title: "Password",
};

const PasswordPage = async () => {
  await connection();
  await getUserOrRedirect();
  return (
    <>
      <PasswordHeading />
      <VStack maxWidth={480} width="100%">
        <CardCompact
          content={<ChangePasswordForm />}
          description="Choose a strong, unique password"
          title="Update password"
        />
      </VStack>
    </>
  );
};

export default PasswordPage;
