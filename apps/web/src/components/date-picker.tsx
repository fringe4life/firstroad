"use client";

import type { ISODateString } from "@astryxdesign/core/Calendar";
import { DateInput } from "@astryxdesign/core/DateInput";
import { useImperativeHandle, useState } from "react";
import type { Maybe } from "@/types";

export interface DateReset {
  reset: () => void;
}

interface DatePickerProps {
  defaultValue?: string;
  id: string;
  name: string;
  ref: React.RefObject<Maybe<DateReset>>;
}

const todayIso = (): ISODateString =>
  new Date().toISOString().slice(0, 10) as ISODateString;

const toIsoDate = (value?: string): ISODateString | undefined => {
  if (!value) {
    return undefined;
  }
  return value.slice(0, 10) as ISODateString;
};

const DatePicker = ({ id, name, defaultValue, ref }: DatePickerProps) => {
  const [date, setDate] = useState<ISODateString | undefined>(
    () => toIsoDate(defaultValue) ?? todayIso(),
  );

  useImperativeHandle(ref, () => ({
    reset: () => setDate(todayIso()),
  }));

  return (
    <>
      <DateInput
        format="system_date"
        id={id}
        label="Deadline"
        onChange={setDate}
        value={date}
        width="100%"
      />
      <input name={name} type="hidden" value={date ?? ""} />
    </>
  );
};

export { DatePicker };
