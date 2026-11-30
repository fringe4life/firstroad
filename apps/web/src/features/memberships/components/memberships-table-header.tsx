import {
  TableHeader,
  TableHeaderCell,
  TableRow,
} from "@astryxdesign/core/Table";

const MembershipsTableHeader = () => (
  <TableHeader>
    <TableRow isHeaderRow>
      <TableHeaderCell>Username</TableHeaderCell>
      <TableHeaderCell>Email</TableHeaderCell>
      <TableHeaderCell>Joined At</TableHeaderCell>
      <TableHeaderCell>Verified</TableHeaderCell>
      <TableHeaderCell>Can Create Ticket?</TableHeaderCell>
      <TableHeaderCell>Can Update Ticket?</TableHeaderCell>
      <TableHeaderCell>Can Delete Ticket?</TableHeaderCell>
      <TableHeaderCell />
    </TableRow>
  </TableHeader>
);

export { MembershipsTableHeader };
