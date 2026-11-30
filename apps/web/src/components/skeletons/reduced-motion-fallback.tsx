import { Text } from "@astryxdesign/core/Text";
import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";

const styles = stylex.create({
  motionOnly: {
    "@media (prefers-reduced-motion: reduce)": {
      display: "none",
    },
    display: "contents",
  },
  reducedOnly: {
    "@media (prefers-reduced-motion: reduce)": {
      display: "block",
    },
    display: "none",
  },
});

interface ReducedMotionFallbackProps {
  children: ReactNode;
}

const ReducedMotionFallback = ({ children }: ReducedMotionFallbackProps) => (
  <>
    <Text role="status" type="supporting" xstyle={styles.reducedOnly}>
      Loading
    </Text>
    <div {...stylex.props(styles.motionOnly)}>{children}</div>
  </>
);

export { ReducedMotionFallback };
