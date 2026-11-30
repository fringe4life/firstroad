import { Link } from "@astryxdesign/core/Link";
import { CardCompact } from "@/components/card-compact";
import { signInPath } from "@/path";
import { ForgotPasswordForm } from "./forgot-password-form";

const ForgotPasswordPageContent = () => (
  <CardCompact
    content={<ForgotPasswordForm />}
    description="Enter your email address and we'll send you a link to reset your password"
    footer={
      <Link color="secondary" href={signInPath()} type="supporting">
        Back to Sign In
      </Link>
    }
    title="Forgot Password"
  />
);

export { ForgotPasswordPageContent };
