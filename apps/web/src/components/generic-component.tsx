import { VStack } from "@astryxdesign/core/VStack";
import { Bug, CircleSlash2 } from "lucide-react";
import type {
  ComponentPropsWithoutRef,
  ComponentType,
  ElementType,
} from "react";
import { Placeholder } from "@/components/placeholder";
import type { Id, List, UnsuccessfulState } from "@/types";

interface GenericComponentProps<T, P, E extends ElementType = "div">
  extends UnsuccessfulState {
  as?: E;
  Component: ComponentType<P>;
  className?: string;
  items: List<T>;
  renderProps: (item: T, index: number) => P;
  wrapperProps?: ComponentPropsWithoutRef<E>;
}

const GenericComponent = <T extends Id, P, E extends ElementType = "div">({
  Component,
  items,
  renderProps,
  as,
  className,
  wrapperProps,
  emptyStateMessage,
  errorStateMessage = "An error occurred while fetching the data",
}: GenericComponentProps<T, P, E>) => {
  const isError = !items;
  const isEmpty = !isError && items.length === 0;
  const message = isError ? errorStateMessage : emptyStateMessage;
  const icon = isError ? <Bug /> : <CircleSlash2 />;
  if (isError || isEmpty) {
    return <Placeholder icon={icon} label={message} />;
  }

  return (
    <VStack as={as ?? "div"} className={className} gap={2} {...wrapperProps}>
      {items.map((item, index) => (
        <Component key={item.id} {...renderProps(item, index)} />
      ))}
    </VStack>
  );
};

export { GenericComponent };
