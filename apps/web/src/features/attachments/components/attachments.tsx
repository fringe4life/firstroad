import { VStack } from "@astryxdesign/core/VStack";
import { CardCompact } from "@/components/card-compact";
import { AttachmentCreateForm } from "@/features/attachments/components/attachment-create-form";
import { AttachmentList } from "@/features/attachments/components/attachment-list";
import type { AttachmentsProps } from "@/features/attachments/types";

const Attachments = ({
  ownerId,
  isOwner,
  attachments,
  createAttachmentAction,
  deleteAttachmentAction,
  onClientAttachmentCreated,
  onClientAttachmentDeleted,
}: AttachmentsProps) => (
  <CardCompact
    content={
      <VStack gap={4} width="100%">
        <AttachmentList
          attachments={attachments}
          deleteAttachmentAction={deleteAttachmentAction}
          isOwner={isOwner}
          onClientAttachmentDeleted={onClientAttachmentDeleted}
          ownerId={ownerId}
        />
        {isOwner ? (
          <AttachmentCreateForm
            createAttachmentAction={createAttachmentAction}
            onClientAttachmentCreated={onClientAttachmentCreated}
            ownerId={ownerId}
          />
        ) : null}
      </VStack>
    }
    description="Attached Images or PDFs"
    title="Attachments"
  />
);

export { Attachments };
