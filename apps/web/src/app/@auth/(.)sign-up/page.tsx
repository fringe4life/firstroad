"use client";

import { AuthInterceptDialog } from "@/components/auth-intercept-dialog";
import { SignUpPageContent } from "@/features/password/components/sign-up-page-content";
import { signUpPath } from "@/path";

const SignUpModal = () => (
  <AuthInterceptDialog path={signUpPath()} title="Create an account">
    <SignUpPageContent />
  </AuthInterceptDialog>
);

export default SignUpModal;
