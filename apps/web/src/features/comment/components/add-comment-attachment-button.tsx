"use client";

import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Layout, LayoutContent } from "@astryxdesign/core/Layout";
import { LucidePaperclip } from "lucide-react";
import { createCommentAttachment } from "@/features/attachments/actions/create-attachment";
import { AttachmentCreateForm } from "@/features/attachments/components/attachment-create-form";
import type { AttachmentCreatedPayload } from "@/features/attachments/types";
import { useToggle } from "@/hooks/use-toggle";

interface AddCommentAttachmentButtonProps {
  commentId: string;
  onClientAttachmentCreated?: (payload: AttachmentCreatedPayload) => void;
}

const AddCommentAttachmentButton = ({
  commentId,
  onClientAttachmentCreated,
}: AddCommentAttachmentButtonProps) => {
  const { value: isOpen, close, open, onOpenChange } = useToggle(false);

  return (
    <>
      <IconButton
        icon={<LucidePaperclip />}
        label="Add attachment"
        onClick={open}
        variant="secondary"
      />

      <Dialog isOpen={isOpen} onOpenChange={onOpenChange} purpose="form">
        <Layout
          content={
            <LayoutContent isScrollable={false}>
              <AttachmentCreateForm
                createAttachmentAction={createCommentAttachment}
                onClientAttachmentCreated={onClientAttachmentCreated}
                onSuccess={close}
                ownerId={commentId}
              />
            </LayoutContent>
          }
          header={
            <DialogHeader
              onOpenChange={onOpenChange}
              subtitle="Upload files to attach to this comment."
              title="Add attachments"
            />
          }
          height="auto"
        />
      </Dialog>
    </>
  );
};

export { AddCommentAttachmentButton };
