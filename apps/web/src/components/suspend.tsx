import type { ReactNode, ViewTransitionProps } from "react";
import { Suspense, ViewTransition } from "react";
import { ReducedMotionFallback } from "@/components/skeletons/reduced-motion-fallback";

interface SuspendProps
  extends Omit<React.ComponentProps<typeof Suspense>, "name">,
    ViewTransitionProps {
  /** Keep a small or already-labeled fallback instead of the Loading text. */
  reducedMotion?: "text" | "keep";
}

const fallbackForMotion = (
  fallback: ReactNode,
  reducedMotion: SuspendProps["reducedMotion"],
) => {
  if (reducedMotion === "keep" || fallback === null || fallback === undefined) {
    return fallback;
  }
  return <ReducedMotionFallback>{fallback}</ReducedMotionFallback>;
};

const Suspend = ({
  children,
  fallback,
  reducedMotion = "text",
  ...props
}: SuspendProps) => (
  <Suspense fallback={fallbackForMotion(fallback, reducedMotion)}>
    <ViewTransition {...props}>{children}</ViewTransition>
  </Suspense>
);

export { Suspend };
