"use client";

import { IconButton } from "@astryxdesign/core/IconButton";
import { LucidePencil } from "lucide-react";
import type { CommentEditButtonProps } from "@/features/comment/types";

const CommentEditButton = ({ comment, onEdit }: CommentEditButtonProps) => {
  const handleEdit = () => {
    onEdit(comment.id, comment.content);
  };

  return (
    <IconButton
      icon={<LucidePencil />}
      label="Edit comment"
      onClick={handleEdit}
      variant="secondary"
    />
  );
};

export { CommentEditButton };
