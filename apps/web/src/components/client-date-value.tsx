"use client";

import { Text } from "@astryxdesign/core/Text";
import { use } from "react";
import { browser } from "react-dom";

interface ClientDateValueProps {
  date: Date | string;
  options?: Intl.DateTimeFormatOptions;
}

/**
 * Formats a date with the browser's locale and time zone. `use(browser())`
 * skips server rendering; the parent Suspense fallback is the initial HTML.
 */
const ClientDateValue = ({ date, options }: ClientDateValueProps) => {
  use(browser("Date formatting depends on the browser locale and time zone."));

  const dateValue = date instanceof Date ? date : new Date(date);

  return (
    <time dateTime={dateValue.toISOString()}>
      <Text type="supporting">
        {dateValue.toLocaleString(undefined, options)}
      </Text>
    </time>
  );
};

export type { ClientDateValueProps };
export { ClientDateValue };
