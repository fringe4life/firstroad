import { Link } from "@astryxdesign/core/Link";
import { LucideArrowUpRightFromSquare } from "lucide-react";
import { ticketPath } from "@/path";
import type { ReferencedTicketItemProps } from "../types";

const ReferencedTicketItem = ({
  referencedTicket,
}: ReferencedTicketItemProps) => (
  <Link href={ticketPath(referencedTicket.slug)}>
    <LucideArrowUpRightFromSquare />
    {referencedTicket.title}
  </Link>
);

export { ReferencedTicketItem };
