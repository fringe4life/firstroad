"use client";

import { Button } from "@astryxdesign/core/Button";
import { TicketX } from "lucide-react";
import type { ErrorInfo } from "next/error";
import { Placeholder } from "@/components/placeholder";

const TicketError = ({ error, retry }: ErrorInfo) => (
  <Placeholder
    button={<Button label="Try again" onClick={retry} variant="secondary" />}
    icon={<TicketX />}
    label={error instanceof Error ? error.message : "please try again later"}
  />
);

export default TicketError;
