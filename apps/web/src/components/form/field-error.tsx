import { Text } from "@astryxdesign/core/Text";
import type { ActionState } from "@/utils/to-action-state";

interface FieldErrorProps {
  actionState?: ActionState;
  message?: string;
  name: string;
}

const FieldError = ({ actionState, message, name }: FieldErrorProps) => {
  const fieldError = message ?? actionState?.fieldErrors[name]?.[0];
  if (fieldError) {
    return (
      <Text display="block" type="supporting">
        {fieldError}
      </Text>
    );
  }

  return null;
};

export { FieldError };
