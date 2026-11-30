"use client";

import { useRef, useState } from "react";
import { FieldError } from "@/components/form/field-error";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";
import { useAppFormAction } from "@/hooks/use-app-form-action";
import { firstFieldError } from "@/lib/form-data";
import type {
  AttachmentCreateFormProps,
  AttachmentCreateResult,
  AttachmentInputWithPreviewsRef,
} from "../types";
import { AttachmentInputWithPreviews } from "./attachment-input-with-previews";

const AttachmentCreateForm = ({
  ownerId,
  createAttachmentAction,
  onSuccess,
  onClientAttachmentCreated,
}: AttachmentCreateFormProps) => {
  const inputRef = useRef<AttachmentInputWithPreviewsRef>(null);
  const [previewCount, setPreviewCount] = useState(0);

  const { formAction, isPending, result } =
    useAppFormAction<AttachmentCreateResult>(createAttachmentAction, {
      onSuccess: (data) => {
        if (data.created && data.item) {
          onClientAttachmentCreated?.({
            created: data.created,
            item: data.item,
          });
        }
        if (inputRef.current) {
          inputRef.current.reset();
        }
        setPreviewCount(0);
        onSuccess?.();
      },
    });

  const filesError = firstFieldError(result.validationErrors, "files");
  const serverError =
    typeof result.serverError === "string" ? result.serverError : undefined;

  return (
    <Form action={formAction}>
      <input name="ownerId" type="hidden" value={ownerId} />
      <AttachmentInputWithPreviews
        onPreviewsChange={setPreviewCount}
        ref={inputRef}
      />
      <FieldError message={filesError} name="files" />
      <FieldError message={serverError} name="form" />
      <SubmitButton
        disabled={previewCount === 0}
        isPending={isPending}
        label="Upload"
      />
    </Form>
  );
};

export { AttachmentCreateForm };
