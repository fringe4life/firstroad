"use client";

import { Avatar } from "@astryxdesign/core/Avatar";
import {
  DropdownMenu,
  DropdownMenuDivider,
  DropdownMenuItem,
} from "@astryxdesign/core/DropdownMenu";
import { LucideLock, LucideLogOut, LucideUser } from "lucide-react";
import { useRouter } from "next/navigation";
import { signOut } from "@/features/auth/actions/signout";
import type { User } from "@/features/auth/types";
import { useAppAction } from "@/hooks/use-app-form-action";
import { accountPasswordPath, accountProfilePath } from "@/path";

interface AccountDropdownProps {
  user: Pick<User, "name" | "image">;
}

const AccountDropdown = ({ user }: AccountDropdownProps) => {
  const router = useRouter();
  const { execute, isPending } = useAppAction(signOut);

  const handleSignOut = () => {
    execute({});
  };

  const goToProfile = () => {
    router.push(accountProfilePath());
  };

  const goToPassword = () => {
    router.push(accountPasswordPath());
  };

  return (
    <DropdownMenu
      button={{
        icon: (
          <Avatar name={user.name} size="sm" src={user.image ?? undefined} />
        ),
        isDisabled: isPending,
        isIconOnly: true,
        label: user.name,
        variant: "ghost",
      }}
    >
      <DropdownMenuItem
        icon={<LucideUser />}
        label="Profile"
        onClick={goToProfile}
      />
      <DropdownMenuItem
        icon={<LucideLock />}
        label="Password"
        onClick={goToPassword}
      />
      <DropdownMenuDivider />
      <DropdownMenuItem
        icon={<LucideLogOut />}
        isDisabled={isPending}
        label={isPending ? "Signing Out..." : "Sign Out"}
        onClick={handleSignOut}
      />
    </DropdownMenu>
  );
};

export { AccountDropdown };
