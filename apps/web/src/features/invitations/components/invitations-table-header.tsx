import {
  TableHeader,
  TableHeaderCell,
  TableRow,
} from "@astryxdesign/core/Table";

const InvitationsTableHeader = () => (
  <TableHeader>
    <TableRow isHeaderRow>
      <TableHeaderCell>Email</TableHeaderCell>
      <TableHeaderCell>Invited At</TableHeaderCell>
      <TableHeaderCell>Invited By</TableHeaderCell>
      <TableHeaderCell />
    </TableRow>
  </TableHeader>
);

export { InvitationsTableHeader };
