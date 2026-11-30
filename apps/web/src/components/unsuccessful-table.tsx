import { TableBody, TableCell, TableRow } from "@astryxdesign/core/Table";
import type { PlaceholderProps } from "@/components/placeholder";
import { Placeholder } from "@/components/placeholder";

interface UnsuccessfulTableProps extends PlaceholderProps {
  colSpan: number;
}

const UnsuccessfulTable = ({
  colSpan,
  ...placeholderProps
}: UnsuccessfulTableProps) => (
  <TableBody>
    <TableRow>
      <TableCell colSpan={colSpan}>
        <Placeholder {...placeholderProps} />
      </TableCell>
    </TableRow>
  </TableBody>
);

export { UnsuccessfulTable };
