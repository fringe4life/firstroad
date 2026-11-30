"use client";

import { EmptyState } from "@astryxdesign/core/EmptyState";
import { MessageSquareWarning } from "lucide-react";
import type { ReactNode } from "react";

export interface PlaceholderProps {
  button?: ReactNode;
  icon?: ReactNode;
  label: string;
}

const Placeholder = ({ label, icon, button }: PlaceholderProps) => (
  <EmptyState
    actions={button}
    icon={icon ?? <MessageSquareWarning />}
    title={label}
  />
);

export { Placeholder };
