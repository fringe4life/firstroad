"use client";

import { Field } from "@astryxdesign/core/Field";
import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import type { ChangeEventHandler } from "react";
import { useEffect, useId, useImperativeHandle, useRef, useState } from "react";
import { AttachmentPreviewCard } from "@/features/attachments/components/attachment-preview";
import { ACCEPTED_FILE_TYPES } from "../constants";
import type {
  AttachmentInputWithPreviewsProps,
  AttachmentPreview,
} from "../types";
import { createAttachmentPreviews } from "../utils/attachment-previews";
import { revokeImagePreviews } from "../utils/revoke-previews";

const AttachmentInputWithPreviews = ({
  disabled = false,
  fileInputId,
  label = "Files",
  name = "files",
  onPreviewsChange,
  ref,
}: AttachmentInputWithPreviewsProps) => {
  const generatedId = useId();
  const id = fileInputId ?? generatedId;
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [previews, setPreviews] = useState<AttachmentPreview[]>([]);

  const hasPreviews = previews.length > 0;

  const reset = () => {
    setPreviews((previous) => {
      revokeImagePreviews(previous);
      return [];
    });
    if (inputRef.current) {
      inputRef.current.value = "";
    }
    queueMicrotask(() => onPreviewsChange?.(0));
  };

  useImperativeHandle(ref, () => ({ reset }));

  useEffect(() => () => revokeImagePreviews(previews), [previews]);

  const handleFilesChange: ChangeEventHandler<HTMLInputElement> = (
    event,
  ): void => {
    const { files } = event.target;
    const nextPreviews = createAttachmentPreviews(files);
    setPreviews((previousPreviews) => {
      revokeImagePreviews(previousPreviews);
      return nextPreviews;
    });
    onPreviewsChange?.(nextPreviews.length);
  };

  const handleRemovePreview = (previewId: string): void => {
    const removedPreview = previews.find((preview) => preview.id === previewId);
    const nextPreviews = previews.filter((preview) => preview.id !== previewId);

    if (removedPreview) {
      revokeImagePreviews([removedPreview]);
    }

    setPreviews(nextPreviews);

    const input = inputRef.current;
    if (input) {
      const dataTransfer = new DataTransfer();
      for (const preview of nextPreviews) {
        dataTransfer.items.add(preview.file);
      }
      input.files = dataTransfer.files;
    }
    onPreviewsChange?.(nextPreviews.length);
  };

  return (
    <VStack gap={2} width="100%">
      <Field inputID={id} isDisabled={disabled} label={label} width="100%">
        <input
          accept={ACCEPTED_FILE_TYPES.join(",")}
          disabled={disabled}
          id={id}
          multiple
          name={name}
          onChange={handleFilesChange}
          ref={inputRef}
          type="file"
        />
      </Field>
      {hasPreviews ? (
        <Grid columns={{ minWidth: 156 }} gap={3} justify="start" width="100%">
          {previews.map((preview) => (
            <AttachmentPreviewCard
              key={preview.id}
              onRemove={handleRemovePreview}
              preview={preview}
            />
          ))}
        </Grid>
      ) : null}
    </VStack>
  );
};

export { AttachmentInputWithPreviews };
