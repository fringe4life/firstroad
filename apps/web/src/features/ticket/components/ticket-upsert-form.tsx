"use client";

import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import type { TicketModel } from "@firstroad/db/client-types";
import * as stylex from "@stylexjs/stylex";
import { Suspense, useId, useRef } from "react";
import type { DateReset } from "@/components/date-picker";
import { DatePicker } from "@/components/date-picker";
import { FieldError } from "@/components/form/field-error";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";
import { TextAreaField } from "@/components/form/text-area-field";
import { TextField } from "@/components/form/text-field";
import { AttachmentInputWithPreviews } from "@/features/attachments/components/attachment-input-with-previews";
import type { AttachmentInputWithPreviewsRef } from "@/features/attachments/types";
import { useAppFormAction } from "@/hooks/use-app-form-action";
import { firstFieldError, formString } from "@/lib/form-data";
import { fromCent } from "@/utils/currency";
import { toDeadlineString } from "@/utils/normalise-date";
import { upsertTicket } from "../actions/upsert-ticket";

type TicketUpsertFormTicket = Pick<
  TicketModel,
  "bounty" | "deadline" | "description" | "id" | "title"
>;

interface TicketUpsertFormProps {
  ticket?: TicketUpsertFormTicket;
}

const styles = stylex.create({
  pair: {
    "@media (min-width: 450px)": {
      gridTemplateColumns: "1fr 1fr",
    },
    gridTemplateColumns: "1fr",
    width: "100%",
  },
});

const fieldValue = (input: unknown, name: string, fallback?: string) =>
  input instanceof FormData ? formString(input, name) : (fallback ?? "");

const resetTicketFormFields = (
  datePicker: DateReset | null,
  attachments: AttachmentInputWithPreviewsRef | null,
) => {
  if (datePicker) {
    datePicker.reset();
  }
  if (attachments) {
    attachments.reset();
  }
};

const bountyDefault = (bounty: number | undefined) =>
  bounty ? String(fromCent(bounty)) : "";

const formLabel = (ticket: TicketUpsertFormTicket | undefined) =>
  ticket ? "Edit" : "Create";

const TicketUpsertForm = ({ ticket }: TicketUpsertFormProps) => {
  const deadlineId = useId();
  const datePickerImperativeHandleRef = useRef<DateReset>(null);
  const attachmentInputRef = useRef<AttachmentInputWithPreviewsRef>(null);

  const { formAction, input, isPending, result } = useAppFormAction(
    upsertTicket,
    {
      onSuccess: () => {
        resetTicketFormFields(
          datePickerImperativeHandleRef.current,
          attachmentInputRef.current,
        );
      },
      toast: false,
    },
  );

  const serverError =
    typeof result.serverError === "string" ? result.serverError : undefined;

  return (
    <Form action={formAction}>
      {ticket?.id ? <input name="id" type="hidden" value={ticket.id} /> : null}
      <TextField
        defaultValue={fieldValue(input, "title", ticket?.title)}
        error={firstFieldError(result.validationErrors, "title")}
        htmlName="title"
        label="Title"
      />
      <TextAreaField
        defaultValue={fieldValue(input, "description", ticket?.description)}
        error={firstFieldError(result.validationErrors, "description")}
        htmlName="description"
        label="Content"
      />
      <Grid columns={2} gap={2} width="100%" xstyle={styles.pair}>
        <VStack width="100%">
          <Suspense fallback={null}>
            <DatePicker
              defaultValue={toDeadlineString(
                fieldValue(
                  input,
                  "deadline",
                  toDeadlineString(ticket?.deadline),
                ),
              )}
              id={deadlineId}
              name="deadline"
              ref={datePickerImperativeHandleRef}
            />
          </Suspense>
          <FieldError
            message={firstFieldError(result.validationErrors, "deadline")}
            name="deadline"
          />
        </VStack>
        <TextField
          defaultValue={fieldValue(
            input,
            "bounty",
            bountyDefault(ticket?.bounty),
          )}
          error={firstFieldError(result.validationErrors, "bounty")}
          htmlName="bounty"
          label="Bounty ($)"
        />
      </Grid>
      <AttachmentInputWithPreviews ref={attachmentInputRef} />
      <FieldError message={serverError} name="form" />
      <SubmitButton isPending={isPending} label={formLabel(ticket)} />
    </Form>
  );
};

export { TicketUpsertForm };
