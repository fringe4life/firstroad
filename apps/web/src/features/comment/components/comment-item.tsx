"use client";

import { Avatar } from "@astryxdesign/core/Avatar";
import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { Layout, LayoutContent, LayoutHeader } from "@astryxdesign/core/Layout";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import * as stylex from "@stylexjs/stylex";
import { ViewTransition } from "react";
import { deleteCommentAttachment } from "@/features/attachments/actions/delete-attachment";
import { AttachmentList } from "@/features/attachments/components/attachment-list";
import { CommentOwnerButtons } from "@/features/comment/components/comment-owner-buttons";
import type { CommentItemProps } from "@/features/comment/types";
import { TimeAgo } from "./time-ago";

const styles = stylex.create({
  card: {
    width: "100%",
  },
  owner: {
    backgroundColor: "color-mix(in srgb, CanvasText 7%, Canvas)",
    borderColor: "color-mix(in srgb, CanvasText 30%, transparent)",
  },
});

const commentPresentation = (
  comment: CommentItemProps["comment"],
  userId: string | undefined,
) => {
  const canUpdate = comment.canUpdate ?? false;
  const canDelete = comment.canDelete ?? false;
  const isOwner = userId === comment.userId;
  return {
    canDelete,
    canUpdate,
    hasAttachments: Boolean(
      comment.attachments && comment.attachments.length > 0,
    ),
    isOwner,
    showOwnerButtons: isOwner && (canUpdate || canDelete),
    userName: comment.user.name || "Anonymous",
  };
};

const CommentItem = ({
  comment,
  onAttachmentCreated,
  onAttachmentDeleted,
  onBeginDelete,
  onCommitDelete,
  onEdit,
  userId,
}: CommentItemProps) => {
  const { updatedAt, createdAt, content, attachments, id } = comment;
  const {
    canDelete,
    canUpdate,
    hasAttachments,
    isOwner,
    showOwnerButtons,
    userName,
  } = commentPresentation(comment, userId);

  return (
    <ViewTransition key={id}>
      <HStack align="start" data-owner={isOwner ? "true" : undefined} gap={2}>
        <Card
          maxWidth="26.25rem"
          xstyle={[styles.card, isOwner ? styles.owner : undefined]}
        >
          <Layout
            content={
              <LayoutContent isScrollable={false}>
                <VStack gap={3} width="100%">
                  <Text wordBreak="break-word">{content}</Text>
                  {hasAttachments && attachments ? (
                    <AttachmentList
                      attachments={attachments}
                      deleteAttachmentAction={deleteCommentAttachment}
                      isOwner={isOwner}
                      onClientAttachmentDeleted={onAttachmentDeleted}
                      ownerId={comment.id}
                    />
                  ) : null}
                </VStack>
              </LayoutContent>
            }
            header={
              <LayoutHeader hasDivider>
                <HStack align="center" gap={3}>
                  <Avatar name={userName} size="sm" />
                  <VStack>
                    <Heading level={5}>{userName}</Heading>
                    <TimeAgo createdAt={createdAt} updatedAt={updatedAt} />
                  </VStack>
                </HStack>
              </LayoutHeader>
            }
            height="auto"
          />
        </Card>
        <VStack gap={1}>
          {showOwnerButtons ? (
            <CommentOwnerButtons
              canDelete={canDelete}
              canUpdate={canUpdate}
              comment={{ content, id }}
              onBeginDelete={onBeginDelete}
              onClientAttachmentCreated={onAttachmentCreated}
              onCommitDelete={onCommitDelete}
              onEdit={onEdit}
            />
          ) : null}
        </VStack>
      </HStack>
    </ViewTransition>
  );
};

export { CommentItem };
