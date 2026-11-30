"use client";

import { TextInput } from "@astryxdesign/core/TextInput";

interface SearchInputProps {
  onChange: (value: string) => void;
  placeholder: string;
  value?: string;
}

const SearchInput = ({
  value = "",
  onChange,
  placeholder,
}: SearchInputProps) => (
  <TextInput
    isLabelHidden
    label={placeholder}
    onChange={onChange}
    placeholder={placeholder}
    value={value}
    width="100%"
  />
);

export { SearchInput };
