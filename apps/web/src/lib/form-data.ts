import { getFilesFromFormData } from "@/features/attachments/utils/get-files-from-form-data";

interface StandardIssue {
  message: string;
  path?: readonly (PropertyKey | { key: PropertyKey })[];
}

type StandardResult<Output> =
  | { issues: readonly StandardIssue[]; value?: undefined }
  | { issues?: undefined; value: Output };

interface StandardSchema<Input, Output> {
  "~standard": {
    types?: { input: Input; output: Output };
    validate: (
      value: unknown,
    ) => StandardResult<Output> | Promise<StandardResult<Output>>;
    vendor: string;
    version: 1;
  };
}

interface SchemaWithStandard<Output> {
  "~standard": StandardSchema<unknown, Output>["~standard"];
}

const isFile = (value: FormDataEntryValue): value is File =>
  value instanceof File;

/**
 * Turn a form post into the plain object Valibot already validates.
 * File inputs are collected separately so a text schema never sees a File.
 */
const valuesFromFormData = (submitted: FormData): Record<string, unknown> => {
  const values: Record<string, unknown> = {};

  for (const [key, value] of submitted.entries()) {
    if (isFile(value)) {
      continue;
    }
    const current = values[key];
    if (typeof current === "string") {
      values[key] = [current, value];
    } else if (Array.isArray(current)) {
      current.push(value);
    } else {
      values[key] = value;
    }
  }

  const files = getFilesFromFormData(submitted);
  if (files.length > 0) {
    values.files = files;
  }

  return values;
};

/**
 * Standard Schema adapter so `<form action={formAction}>` can post FormData
 * into a Valibot object schema.
 */
const formData = <Output>(schema: SchemaWithStandard<Output>) =>
  ({
    "~standard": {
      types: {
        input: undefined as unknown as FormData,
        output: undefined as unknown as Output,
      },
      validate: (value: unknown) => {
        const input =
          value instanceof FormData ? valuesFromFormData(value) : value;
        return schema["~standard"].validate(input);
      },
      vendor: "firstroad",
      version: 1 as const,
    },
  }) satisfies StandardSchema<FormData, Output>;

const formString = (input: unknown, name: string): string => {
  if (input instanceof FormData) {
    const value = input.get(name);
    return typeof value === "string" ? value : "";
  }
  if (input && typeof input === "object" && name in input) {
    const value = (input as Record<string, unknown>)[name];
    return typeof value === "string" ? value : "";
  }
  return "";
};

const firstFieldError = (errors: unknown, name: string): string | undefined => {
  if (!errors || typeof errors !== "object" || !(name in errors)) {
    return;
  }
  const entry = (errors as Record<string, { _errors?: string[] } | undefined>)[
    name
  ];
  return entry?._errors?.[0];
};

export { firstFieldError, formData, formString };
