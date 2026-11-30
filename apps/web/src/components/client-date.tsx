import { Skeleton } from "@astryxdesign/core/Skeleton";
import * as stylex from "@stylexjs/stylex";
import type { ClientDateValueProps } from "@/components/client-date-value";
import { ClientDateValue } from "@/components/client-date-value";
import { Suspend } from "@/components/suspend";

const styles = stylex.create({
  // Block would break "date by name" onto two lines. Inline keeps it in the
  // sentence, so it wraps only when the row is actually too narrow.
  placeholder: {
    display: "inline-block",
    verticalAlign: "middle",
  },
});

const ClientDateFallback = () => (
  <Skeleton aria-hidden height={16} width={138} xstyle={styles.placeholder} />
);

const ClientDate = (props: ClientDateValueProps) => (
  <Suspend fallback={<ClientDateFallback />} reducedMotion="keep">
    <ClientDateValue {...props} />
  </Suspend>
);

export { ClientDate };
