"use client";

import { Button } from "@astryxdesign/core/Button";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { useTransition } from "react";
import { authClient } from "@/lib/auth-client";
import { ticketsPath } from "@/path";

const GithubLoginButton = () => {
  const [isPending, startTransition] = useTransition();

  const handleGithubLogin = () => {
    startTransition(async () => {
      await authClient.signIn.social({
        callbackURL: ticketsPath(),
        provider: "github",
      });
    });
  };

  return (
    <Button
      icon={<SiGithub />}
      isDisabled={isPending}
      isLoading={isPending}
      label={isPending ? "Signing in..." : "Login with Github"}
      onClick={handleGithubLogin}
      size="lg"
      variant="secondary"
      width="100%"
    />
  );
};

export { GithubLoginButton };
