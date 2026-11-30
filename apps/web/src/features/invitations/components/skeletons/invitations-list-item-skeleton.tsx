import { HStack } from "@astryxdesign/core/HStack";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { TableCell } from "@astryxdesign/core/Table";

const InvitationsListItemSkeleton = () => (
  <>
    <TableCell>
      <Skeleton height={16} width={192} />
    </TableCell>
    <TableCell>
      <Skeleton height={16} width={128} />
    </TableCell>
    <TableCell>
      <Skeleton height={16} width={96} />
    </TableCell>
    <TableCell>
      <HStack gap={2}>
        <Skeleton height={40} width={40} />
        <Skeleton height={40} width={40} />
      </HStack>
    </TableCell>
  </>
);

export { InvitationsListItemSkeleton };
