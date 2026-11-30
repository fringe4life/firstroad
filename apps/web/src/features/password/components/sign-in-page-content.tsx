import { Grid } from "@astryxdesign/core/Grid";
import { Link } from "@astryxdesign/core/Link";
import { CardCompact } from "@/components/card-compact";
import { forgotPasswordPath, signInOTPSendPath, signUpPath } from "@/path";
import { GithubLoginButton } from "./github-login-button";
import { SignInForm } from "./sign-in-form";

const SignInPageContent = () => (
  <CardCompact
    content={<SignInForm />}
    description="Sign in to your account"
    footer={
      <Grid columns={{ max: 2, minWidth: 200 }} gap={4} width="100%">
        <Link color="secondary" href={signUpPath()} type="supporting">
          No account yet?
        </Link>
        <Link color="secondary" href={forgotPasswordPath()} type="supporting">
          Forgot Password?
        </Link>
        <Link color="secondary" href={signInOTPSendPath()} type="supporting">
          Sign in with OTP
        </Link>
        <GithubLoginButton />
      </Grid>
    }
    title="Sign in"
  />
);

export { SignInPageContent };
