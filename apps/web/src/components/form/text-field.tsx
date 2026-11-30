"use client";

import type { TextInputType } from "@astryxdesign/core/TextInput";
import { TextInput } from "@astryxdesign/core/TextInput";
import { useState } from "react";

interface TextFieldProps {
  defaultValue?: string;
  error?: string;
  htmlName: string;
  isRequired?: boolean;
  label: string;
  placeholder?: string;
  type?: TextInputType;
  width?: number | string;
}

const TextField = ({
  defaultValue = "",
  error,
  htmlName,
  isRequired,
  label,
  placeholder,
  type = "text",
  width = "100%",
}: TextFieldProps) => {
  const [value, setValue] = useState(defaultValue);

  return (
    <TextInput
      htmlName={htmlName}
      isRequired={isRequired}
      label={label}
      onChange={setValue}
      placeholder={placeholder}
      status={error ? { message: error, type: "error" } : undefined}
      type={type}
      value={value}
      width={width}
    />
  );
};

export { TextField };
