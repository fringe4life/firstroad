import { Button } from "@astryxdesign/core/Button";
import { NavIcon } from "@astryxdesign/core/NavIcon";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { TopNav, TopNavHeading } from "@astryxdesign/core/TopNav";
import { Kanban } from "lucide-react";
import { ViewTransition } from "react";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { AccountDropdown } from "@/features/auth/components/account-dropwdown";
import { HasAuthSuspense } from "@/features/auth/components/has-auth";
import { AuthNavSkeleton } from "@/features/auth/components/skeletons/auth-nav-skeleton";
import { homePath, signInPath, signUpPath } from "@/path";
import { Suspend } from "./suspend";

const Header = () => (
  <TopNav
    endContent={
      <>
        <Suspend
          fallback={<Skeleton height={32} radius="rounded" width={32} />}
          reducedMotion="keep"
        >
          <ThemeSwitcher />
        </Suspend>
        <HasAuthSuspense
          fallback={
            <>
              <AuthNavSkeleton />
              <Skeleton height={32} radius="rounded" width={32} />
            </>
          }
        >
          {(user) => {
            if (user) {
              return (
                <ViewTransition>
                  <AccountDropdown
                    user={{ image: user.image, name: user.name }}
                  />
                </ViewTransition>
              );
            }

            return (
              <ViewTransition>
                <Button
                  href={signUpPath()}
                  label="Sign Up"
                  variant="secondary"
                />
                <Button href={signInPath()} label="Sign In" variant="primary" />
              </ViewTransition>
            );
          }}
        </HasAuthSuspense>
      </>
    }
    heading={
      <TopNavHeading
        heading="FirstTicket"
        headingHref={homePath()}
        logo={<NavIcon icon={<Kanban style={{ height: 16, width: 16 }} />} />}
      />
    }
    label="Main navigation"
  />
);

export { Header };
