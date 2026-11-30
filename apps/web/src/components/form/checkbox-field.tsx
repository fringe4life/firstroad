"use client";

import { CheckboxInput } from "@astryxdesign/core/CheckboxInput";
import { useState } from "react";

interface CheckboxFieldProps {
  defaultChecked?: boolean;
  htmlName: string;
  label: string;
}

const CheckboxField = ({
  defaultChecked = false,
  htmlName,
  label,
}: CheckboxFieldProps) => {
  const [value, setValue] = useState(defaultChecked);

  return (
    <CheckboxInput
      htmlName={htmlName}
      label={label}
      onChange={setValue}
      value={value}
    />
  );
};

export { CheckboxField };
