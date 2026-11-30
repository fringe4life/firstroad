"use client";

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react";
import type { ToasterProps } from "sonner";
import { Toaster as Sonner } from "sonner";
import { useColorMode } from "@/components/theme/theme-provider";

const ICON_STYLE = { height: 16, width: 16 } as const;

const Toaster = (props: ToasterProps) => {
  const { mode } = useColorMode();

  return (
    <Sonner
      icons={{
        error: <OctagonXIcon style={ICON_STYLE} />,
        info: <InfoIcon style={ICON_STYLE} />,
        loading: <Loader2Icon style={ICON_STYLE} />,
        success: <CircleCheckIcon style={ICON_STYLE} />,
        warning: <TriangleAlertIcon style={ICON_STYLE} />,
      }}
      theme={mode}
      {...props}
    />
  );
};

export { Toaster };
