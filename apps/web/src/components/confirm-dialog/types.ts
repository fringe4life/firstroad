import type { useToggle } from "@/hooks/use-toggle";

type ToggleState = ReturnType<typeof useToggle>;

export interface ConfirmDialogContextValue extends ToggleState {
  isPending: boolean;
}

export interface ClickableProps {
  disabled?: boolean;
  isDisabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
}

export interface ConfirmDialogTriggerProps {
  asChild?: boolean;
  children: React.ReactElement<ClickableProps>;
}
