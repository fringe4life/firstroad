import {
  TableHeader,
  TableHeaderCell,
  TableRow,
} from "@astryxdesign/core/Table";

const OrganisationsTableHeader = () => (
  <TableHeader>
    <TableRow isHeaderRow>
      <TableHeaderCell>ID</TableHeaderCell>
      <TableHeaderCell>Name</TableHeaderCell>
      <TableHeaderCell>Joined At</TableHeaderCell>
      <TableHeaderCell>Members</TableHeaderCell>
      <TableHeaderCell>My Role</TableHeaderCell>
      <TableHeaderCell />
    </TableRow>
  </TableHeader>
);

export { OrganisationsTableHeader };
