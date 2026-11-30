"use client";

import { Button } from "@astryxdesign/core/Button";
import { HStack } from "@astryxdesign/core/HStack";
import { useEffect, useRef, useState } from "react";
import { FieldError } from "@/components/form/field-error";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";
import { TextAreaField } from "@/components/form/text-area-field";
import { AttachmentInputWithPreviews } from "@/features/attachments/components/attachment-input-with-previews";
import type { AttachmentInputWithPreviewsRef } from "@/features/attachments/types";
import { getMimeTypeFromFile } from "@/features/attachments/utils/attachment-mime-type";
import { getFilesFromFormData } from "@/features/attachments/utils/get-files-from-form-data";
import { upsertComment } from "@/features/comment/actions/upsert-comment";
import type { UseCommentListResult } from "@/features/comment/hooks/use-comment-list";
import type {
  CommentListPayload,
  EditingState,
} from "@/features/comment/types";
import { useAppFormAction } from "@/hooks/use-app-form-action";
import { firstFieldError, formString } from "@/lib/form-data";

interface UpsertCommentData {
  comment: CommentListPayload;
  message: string;
}

interface CommentCreateFormProps {
  editingState: EditingState;
  onBeginCreate: UseCommentListResult["beginCreate"];
  onBeginEdit: UseCommentListResult["beginEdit"];
  onClear: () => void;
  onCommitUpsert: UseCommentListResult["commitUpsert"];
  ticketId: string;
  userId?: string;
  userName?: string;
}

const optimisticAttachments = (formData: FormData) => {
  const files = getFilesFromFormData(formData);
  if (files.length === 0) {
    return;
  }
  return files.map((file) => ({
    contentType: getMimeTypeFromFile(file),
    downloadUrl: null,
    id: crypto.randomUUID(),
    name: file.name,
  }));
};

const CommentCreateForm = ({
  editingState,
  onBeginCreate,
  onBeginEdit,
  onClear,
  onCommitUpsert,
  ticketId,
  userId,
  userName,
}: CommentCreateFormProps) => {
  const attachmentInputRef = useRef<AttachmentInputWithPreviewsRef>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [formKey, setFormKey] = useState(0);
  const { commentId } = editingState;
  const {
    executeAsync: executeUpsert,
    isPending: isUpsertPending,
    result,
  } = useAppFormAction<UpsertCommentData>(upsertComment);
  const contentError = firstFieldError(result.validationErrors, "content");
  const filesError = firstFieldError(result.validationErrors, "files");

  useEffect(() => {
    if (commentId) {
      wrapRef.current?.querySelector("textarea")?.focus();
    }
  }, [commentId]);

  const formAction = (payload: FormData) => {
    const content = formString(payload, "content");

    if (commentId) {
      onBeginEdit(commentId, content);
    } else if (userId) {
      const clientKey = crypto.randomUUID();
      const attachments = optimisticAttachments(payload);
      onBeginCreate(clientKey, {
        content,
        user: { name: userName || "Anonymous" },
        userId,
        ...(attachments && attachments.length > 0 ? { attachments } : {}),
      });
    }

    return executeUpsert(payload).then((outcome) => {
      if (!onCommitUpsert(outcome)) {
        return;
      }
      const attachmentInput = attachmentInputRef.current;
      if (attachmentInput) {
        attachmentInput.reset();
      }
      setFormKey((current) => current + 1);
      onClear();
    });
  };

  return (
    <div ref={wrapRef}>
      <Form action={formAction} key={`${commentId ?? "create"}-${formKey}`}>
        <input name="ticketId" type="hidden" value={ticketId} />
        <input name="commentId" type="hidden" value={commentId ?? ""} />
        <TextAreaField
          defaultValue={editingState.content ?? ""}
          error={contentError}
          htmlName="content"
          label={commentId ? "Edit comment" : "Add a comment"}
          placeholder="Write your comment here..."
        />
        <AttachmentInputWithPreviews ref={attachmentInputRef} />
        <FieldError message={filesError} name="files" />
        <HStack gap={2}>
          <SubmitButton
            isPending={isUpsertPending}
            label={commentId ? "Update comment" : "Post comment"}
          />
          {commentId ? (
            <Button
              label="Cancel"
              onClick={onClear}
              type="button"
              variant="secondary"
            />
          ) : null}
        </HStack>
      </Form>
    </div>
  );
};

export { CommentCreateForm };
