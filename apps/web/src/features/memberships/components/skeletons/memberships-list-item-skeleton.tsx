import { HStack } from "@astryxdesign/core/HStack";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { TableCell } from "@astryxdesign/core/Table";

const MembershipsListItemSkeleton = () => (
  <>
    <TableCell>
      <Skeleton height={16} width={128} />
    </TableCell>
    <TableCell>
      <Skeleton height={16} width={192} />
    </TableCell>
    <TableCell>
      <Skeleton height={16} width={128} />
    </TableCell>
    <TableCell>
      <Skeleton height={16} width={64} />
    </TableCell>
    <TableCell>
      <Skeleton height={16} width={80} />
    </TableCell>
    <TableCell>
      <Skeleton height={16} width={80} />
    </TableCell>
    <TableCell>
      <Skeleton height={16} width={80} />
    </TableCell>
    <TableCell>
      <HStack gap={2}>
        <Skeleton height={40} width={40} />
        <Skeleton height={40} width={40} />
      </HStack>
    </TableCell>
  </>
);

export { MembershipsListItemSkeleton };
