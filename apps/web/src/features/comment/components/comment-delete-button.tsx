"use client";

import { LucideTrash } from "lucide-react";
import { useTransition } from "react";
import { ConfirmDialog } from "@/components/confirm-dialog/index";
import { PendingIconButton } from "@/components/pending-icon-button";
import { deleteComment } from "@/features/comment/actions/delete-comment";
import type { CommentDeleteButtonProps } from "@/features/comment/types";
import { useAppAction } from "@/hooks/use-app-form-action";

const CommentDeleteButton = ({
  id,
  onBeginDelete,
  onCommitDelete,
}: CommentDeleteButtonProps) => {
  const { executeAsync: executeDelete } = useAppAction<{ message: string }>(
    deleteComment,
  );
  const [isPending, startTransition] = useTransition();
  const handleConfirm = () => {
    startTransition(async () => {
      onBeginDelete(id);
      const outcome = await executeDelete({ commentId: id });
      if (!outcome.data) {
        return;
      }
      onCommitDelete(id);
    });
  };

  return (
    <ConfirmDialog
      closeOnSubmit
      description="Are you sure you want to delete this comment? This action cannot be undone."
      onConfirm={handleConfirm}
      pending={isPending}
      title="Delete comment"
    >
      {({ isPending: isDialogPending }) => (
        <ConfirmDialog.Trigger>
          <PendingIconButton
            disabled={isDialogPending}
            icon={<LucideTrash />}
            label="Delete comment"
            variant="destructive"
          />
        </ConfirmDialog.Trigger>
      )}
    </ConfirmDialog>
  );
};

export { CommentDeleteButton };
