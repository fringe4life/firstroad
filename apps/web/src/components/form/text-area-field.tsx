"use client";

import { TextArea } from "@astryxdesign/core/TextArea";
import { useState } from "react";

interface TextAreaFieldProps {
  defaultValue?: string;
  error?: string;
  htmlName: string;
  isRequired?: boolean;
  label: string;
  placeholder?: string;
  rows?: number;
  width?: number | string;
}

const TextAreaField = ({
  defaultValue = "",
  error,
  htmlName,
  isRequired,
  label,
  placeholder,
  rows,
  width = "100%",
}: TextAreaFieldProps) => {
  const [value, setValue] = useState(defaultValue);

  return (
    <TextArea
      htmlName={htmlName}
      isRequired={isRequired}
      label={label}
      onChange={setValue}
      placeholder={placeholder}
      rows={rows}
      status={error ? { message: error, type: "error" } : undefined}
      value={value}
      width={width}
    />
  );
};

export { TextAreaField };
