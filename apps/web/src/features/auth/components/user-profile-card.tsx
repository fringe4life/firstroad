import { Avatar } from "@astryxdesign/core/Avatar";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { Calendar, CheckCircle2, Mail, XCircle } from "lucide-react";
import { CardCompact } from "@/components/card-compact";
import type { User } from "@/features/auth/types";
import type { Maybe } from "@/types";

interface UserProfileCardProps {
  user: User;
}

const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
});

const ICON_STYLE = { height: 20, width: 20 } as const;

const formatDate = (date: Maybe<string | Date>): string => {
  if (!date) {
    return "Unknown";
  }
  return DATE_FORMATTER.format(new Date(date));
};

const UserProfileCard = ({ user }: UserProfileCardProps) => (
  <CardCompact
    content={
      <VStack gap={6}>
        <HStack align="center" gap={4}>
          <Avatar
            name={user.name ?? "User"}
            size={32}
            src={user.image ?? undefined}
          />
          <Heading level={3}>{user.name ?? "User"}</Heading>
        </HStack>
        <HStack align="center" gap={3}>
          <Mail style={ICON_STYLE} />
          <Text>{user.email}</Text>
        </HStack>
        <HStack align="center" gap={3}>
          {user.emailVerified ? (
            <>
              <CheckCircle2 style={ICON_STYLE} />
              <Text>Email verified</Text>
            </>
          ) : (
            <>
              <XCircle style={ICON_STYLE} />
              <Text>Email not verified</Text>
            </>
          )}
        </HStack>
        <HStack align="center" gap={3}>
          <Calendar style={ICON_STYLE} />
          <Text>Joined {formatDate(user.createdAt)}</Text>
        </HStack>
      </VStack>
    }
    description="Your account details"
    title="Profile Information"
  />
);

export { UserProfileCard };
