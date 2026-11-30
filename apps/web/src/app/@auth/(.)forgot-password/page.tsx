"use client";

import { AuthInterceptDialog } from "@/components/auth-intercept-dialog";
import { ForgotPasswordPageContent } from "@/features/password/components/forgot-password-page-content";
import { forgotPasswordPath } from "@/path";

const ForgotPasswordModal = () => (
  <AuthInterceptDialog
    path={forgotPasswordPath()}
    title="Forgot your password?"
  >
    <ForgotPasswordPageContent />
  </AuthInterceptDialog>
);

export default ForgotPasswordModal;
