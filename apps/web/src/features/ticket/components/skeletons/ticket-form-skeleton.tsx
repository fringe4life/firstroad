import { Grid } from "@astryxdesign/core/Grid";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { VStack } from "@astryxdesign/core/VStack";
import * as stylex from "@stylexjs/stylex";

const styles = stylex.create({
  pair: {
    "@media (min-width: 450px)": {
      gridTemplateColumns: "1fr 1fr",
    },
    gridTemplateColumns: "1fr",
    width: "100%",
  },
  root: {
    marginInline: "auto",
  },
});

const TicketFormSkeleton = () => (
  <VStack gap={2} maxWidth="26.25rem" width="100%" xstyle={styles.root}>
    <VStack gap={2} width="100%">
      <Skeleton height={14} width={48} />
      <Skeleton height={36} width="100%" />
    </VStack>
    <VStack gap={2} width="100%">
      <Skeleton height={14} width={64} />
      <Skeleton height={64} width="100%" />
    </VStack>
    <Grid columns={2} gap={2} width="100%" xstyle={styles.pair}>
      <VStack gap={2} width="100%">
        <Skeleton height={14} width={64} />
        <Skeleton height={36} width="100%" />
      </VStack>
      <VStack gap={2} width="100%">
        <Skeleton height={14} width={80} />
        <Skeleton height={36} width="100%" />
      </VStack>
    </Grid>
    <VStack gap={2} width="100%">
      <Skeleton height={14} width={64} />
      <Skeleton height={36} width="100%" />
    </VStack>
    <Skeleton height={36} width="100%" />
  </VStack>
);

export { TicketFormSkeleton };
