"use client";

import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { formatDistanceToNow } from "date-fns";
import type { Time } from "@/features/comment/types";

const TimeAgoClient = <T extends Time>({ createdAt, updatedAt }: T) => {
  const createdDate = new Date(createdAt);
  const updatedDate = new Date(updatedAt);

  const timeAgo = Number.isNaN(createdDate.getTime())
    ? "Unknown time"
    : formatDistanceToNow(createdDate, { addSuffix: true });

  const isEdited =
    !Number.isNaN(updatedDate.getTime()) &&
    updatedDate.getTime() !== createdDate.getTime();

  return (
    <HStack align="center" gap={2}>
      <Text type="supporting">
        <span suppressHydrationWarning>{timeAgo}</span>
      </Text>
      {Boolean(isEdited) && (
        <>
          <Text type="supporting">•</Text>
          <Text type="supporting">edited</Text>
        </>
      )}
    </HStack>
  );
};

export { TimeAgoClient };
