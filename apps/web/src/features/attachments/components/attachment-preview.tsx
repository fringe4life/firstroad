import { Card } from "@astryxdesign/core/Card";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Text } from "@astryxdesign/core/Text";
import { Thumbnail } from "@astryxdesign/core/Thumbnail";
import { VStack } from "@astryxdesign/core/VStack";
import { FileExclamationPoint, Trash2 } from "lucide-react";
import type { AttachmentPreviewProps } from "../types";

const AttachmentPreviewCard = ({
  preview,
  onRemove,
}: AttachmentPreviewProps) => {
  const { id, file, kind } = preview;

  const handleRemove = () => {
    onRemove(id);
  };

  if (kind === "image") {
    return (
      <Thumbnail
        alt="Attachment preview"
        label={file.name}
        onRemove={handleRemove}
        src={preview.objectUrl}
      />
    );
  }

  let content: React.ReactNode;

  switch (kind) {
    case "pdf": {
      content = (
        <svg aria-label={file.name} role="img" viewBox="0 0 24 24">
          <title>Preview not available</title>
          <path d="M6 2h9l5 5v15H6V2zm8 1.5V8h4.5L14 3.5zM9 13h1.5c.83 0 1.5.67 1.5 1.5S11.33 16 10.5 16H9v-3zm1 1v1h.5c.28 0 .5-.22.5-.5s-.22-.5-.5-.5H10zm3 0h2c.83 0 1.5.67 1.5 1.5S15.83 17 15 17h-2v-3zm1 1v1h1c.28 0 .5-.22.5-.5s-.22-.5-.5-.5h-1zM8 13v3H7v-3h1z" />
        </svg>
      );
      break;
    }
    case "other": {
      content = <FileExclamationPoint />;
      break;
    }
    default: {
      throw new Error(
        `Unhandled attachment preview kind: ${
          // biome-ignore lint/suspicious/noExplicitAny: exhaustive guard
          (preview as any).kind ?? "unknown"
        }`,
      ) as never;
    }
  }

  return (
    <Card padding={2} variant="muted" width={156}>
      <VStack gap={2} width="100%">
        <IconButton
          icon={<Trash2 />}
          label={`Remove ${file.name}`}
          onClick={handleRemove}
          size="sm"
          variant="destructive"
        />
        {content}
        <Text maxLines={1} type="supporting">
          {file.name}
        </Text>
      </VStack>
    </Card>
  );
};

export { AttachmentPreviewCard };
