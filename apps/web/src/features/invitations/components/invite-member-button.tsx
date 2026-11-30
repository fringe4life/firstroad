"use client";

import { Button } from "@astryxdesign/core/Button";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { Layout, LayoutContent } from "@astryxdesign/core/Layout";
import { Selector } from "@astryxdesign/core/Selector";
import { Text } from "@astryxdesign/core/Text";
import { LucidePlus } from "lucide-react";
import { useState } from "react";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";
import { TextField } from "@/components/form/text-field";
import type { OrganisationId } from "@/features/organisation/types";
import { useAppFormAction } from "@/hooks/use-app-form-action";
import { useToggle } from "@/hooks/use-toggle";
import { firstFieldError, formString } from "@/lib/form-data";
import { createInvitation } from "../actions/create-invitation";

type InviteMemberButtonProps = OrganisationId;

const ROLE_OPTIONS = [
  { label: "Member", value: "member" },
  { label: "Admin", value: "admin" },
];

const InviteMemberButton = ({ organizationId }: InviteMemberButtonProps) => {
  const { value: isOpen, open, onOpenChange } = useToggle(false);
  const { formAction, input, isPending, result } = useAppFormAction(
    createInvitation,
    {
      onSuccess: () => {
        onOpenChange(false);
      },
    },
  );
  const [role, setRole] = useState(() => formString(input, "role") || "member");
  const roleError = firstFieldError(result.validationErrors, "role");

  return (
    <>
      <Button icon={<LucidePlus />} label="Invite Member" onClick={open} />

      <Dialog isOpen={isOpen} onOpenChange={onOpenChange} purpose="form">
        <Layout
          content={
            <LayoutContent isScrollable={false}>
              <Form action={formAction}>
                <input
                  name="organizationId"
                  type="hidden"
                  value={organizationId}
                />
                <TextField
                  defaultValue={formString(input, "email")}
                  error={firstFieldError(result.validationErrors, "email")}
                  htmlName="email"
                  isRequired
                  label="Email"
                  placeholder="user@example.com"
                  type="email"
                />
                <Selector
                  htmlName="role"
                  label="Role"
                  onChange={setRole}
                  options={ROLE_OPTIONS}
                  status={
                    roleError
                      ? { message: roleError, type: "error" }
                      : undefined
                  }
                  value={role}
                  width="100%"
                />
                {typeof result.serverError === "string" ? (
                  <Text type="supporting">{result.serverError}</Text>
                ) : null}
                <SubmitButton isPending={isPending} label="Send Invitation" />
              </Form>
            </LayoutContent>
          }
          header={
            <DialogHeader
              onOpenChange={onOpenChange}
              subtitle="Send an invitation to join your organisation."
              title="Invite Member"
            />
          }
          height="auto"
        />
      </Dialog>
    </>
  );
};

export { InviteMemberButton };
