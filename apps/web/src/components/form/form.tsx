import { FormLayout } from "@astryxdesign/core/FormLayout";
import type React from "react";

type FormProps = React.ComponentPropsWithoutRef<"form">;

const Form = ({ action, children, onSubmit, ...formProps }: FormProps) => (
  <form action={action} onSubmit={onSubmit} {...formProps}>
    <FormLayout>{children}</FormLayout>
  </form>
);

export { Form };
