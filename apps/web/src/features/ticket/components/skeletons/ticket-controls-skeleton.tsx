"use cache";

import { Grid } from "@astryxdesign/core/Grid";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import * as stylex from "@stylexjs/stylex";

const styles = stylex.create({
  root: {
    "@media (min-width: 450px)": {
      gridTemplateColumns: "0.55fr 0.45fr",
    },
    gridTemplateColumns: "2fr 1fr",
    marginInline: "auto",
    width: "100%",
  },
});

const TicketsControlSkeleton = async () => (
  <Grid
    columns={2}
    gap={2}
    maxWidth="26.25rem"
    width="100%"
    xstyle={styles.root}
  >
    <Skeleton height={36} width="100%" />
    <Skeleton height={36} width="100%" />
  </Grid>
);

export { TicketsControlSkeleton };
