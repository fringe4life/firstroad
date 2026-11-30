import { Link } from "@astryxdesign/core/Link";
import { CardCompact } from "@/components/card-compact";
import { signInPath } from "@/path";
import { SignUpForm } from "./sign-up-form";

const SignUpPageContent = () => (
  <CardCompact
    content={<SignUpForm />}
    description="Create an accout to get started"
    footer={
      <Link color="secondary" href={signInPath()} type="supporting">
        Have an account? sign in here
      </Link>
    }
    title="Sign Up"
  />
);

export { SignUpPageContent };
