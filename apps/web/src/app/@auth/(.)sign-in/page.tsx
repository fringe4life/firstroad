"use client";

import { AuthInterceptDialog } from "@/components/auth-intercept-dialog";
import { SignInPageContent } from "@/features/password/components/sign-in-page-content";
import { signInPath } from "@/path";

const SignInModal = () => (
  <AuthInterceptDialog path={signInPath()} title="Sign in to your account">
    <SignInPageContent />
  </AuthInterceptDialog>
);

export default SignInModal;
