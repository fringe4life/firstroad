"use client";

import type { ReactNode, RefObject } from "react";
import { CardCompact } from "@/components/card-compact";
import type { EditingState } from "@/features/comment/types";

interface CommentFormCardProps {
  canCreate: boolean | undefined;
  children: ReactNode;
  editingState: EditingState;
  formRef: RefObject<HTMLDivElement | null>;
  userId?: string;
}

const CommentFormCard = ({
  canCreate,
  children,
  editingState,
  formRef,
  userId,
}: CommentFormCardProps) => {
  const isEditing = Boolean(editingState.commentId);
  if (!userId) {
    return null;
  }
  if (!(isEditing || canCreate)) {
    return null;
  }

  return (
    <CardCompact
      content={<div ref={formRef}>{children}</div>}
      description={
        isEditing ? "Update your comment" : "Add a comment to the ticket"
      }
      title={isEditing ? "Edit Comment" : "Create Comment"}
    />
  );
};

export { CommentFormCard };
