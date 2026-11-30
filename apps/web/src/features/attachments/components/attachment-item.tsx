"use client";

import { Button } from "@astryxdesign/core/Button";
import { HStack } from "@astryxdesign/core/HStack";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { Trash2 } from "lucide-react";
import { FieldError } from "@/components/form/field-error";
import { Form } from "@/components/form/form";
import { useAppFormAction } from "@/hooks/use-app-form-action";
import { ATTACHMENT_KIND_ICONS } from "../constants";
import type { AttachmentDeleteResult, AttachmentItemProps } from "../types";
import { getAttachmentKindFromName } from "../utils/attachment-kind";

const AttachmentItem = ({
  attachment,
  isOwner,
  ownerId,
  deleteAttachmentAction,
  onClientAttachmentDeleted,
}: AttachmentItemProps) => {
  const { downloadUrl, id, name } = attachment;
  const { formAction, result } = useAppFormAction<AttachmentDeleteResult>(
    deleteAttachmentAction,
    {
      onSuccess: (data) => {
        if (data.deletedAttachmentId && data.item) {
          onClientAttachmentDeleted?.({
            deletedAttachmentId: data.deletedAttachmentId,
            item: data.item,
          });
        }
      },
    },
  );

  const kind = getAttachmentKindFromName(name);
  const KindIcon = ATTACHMENT_KIND_ICONS[kind];
  const serverError =
    typeof result.serverError === "string" ? result.serverError : undefined;

  const content = downloadUrl ? (
    <Link href={downloadUrl} rel="noopener noreferrer" target="_blank">
      {KindIcon}
      {name}
    </Link>
  ) : (
    <HStack align="center" gap={2}>
      {KindIcon}
      <Text maxLines={1} type="supporting">
        {name}
      </Text>
    </HStack>
  );

  return (
    <HStack
      align="center"
      as="li"
      data-owner={isOwner ? "true" : undefined}
      gap={2}
      width="100%"
    >
      {content}
      {isOwner ? (
        <Form action={formAction}>
          <input name="attachmentId" type="hidden" value={id} />
          <input name="ownerId" type="hidden" value={ownerId} />
          <Button
            icon={<Trash2 />}
            isIconOnly
            label={`Delete ${name}`}
            type="submit"
            variant="destructive"
          />
          <FieldError message={serverError} name="form" />
        </Form>
      ) : null}
    </HStack>
  );
};

export { AttachmentItem };
