"use client";

import { Button } from "@astryxdesign/core/Button";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";
import { TextField } from "@/components/form/text-field";
import { useAppFormAction } from "@/hooks/use-app-form-action";
import { firstFieldError, formString } from "@/lib/form-data";
import { updateOrganisation } from "../actions/update-organisation";

const UpdateOrganisationForm = ({
  organizationId,
  organizationName,
  onSuccess,
}: {
  organizationId: string;
  organizationName: string;
  onSuccess: () => void;
}) => {
  const { formAction, input, isPending, result } = useAppFormAction(
    updateOrganisation,
    {
      onSuccess: () => {
        onSuccess();
      },
    },
  );
  const submittedName = formString(input, "name");

  return (
    <Form action={formAction}>
      <input name="organizationId" type="hidden" value={organizationId} />
      <TextField
        defaultValue={submittedName || organizationName}
        error={firstFieldError(result.validationErrors, "name")}
        htmlName="name"
        isRequired
        label="Organisation name"
        placeholder="Amazon"
      />
      {typeof result.serverError === "string" ? (
        <Text type="supporting">{result.serverError}</Text>
      ) : null}
      <HStack gap={2} justify="end">
        <Button
          label="Cancel"
          onClick={onSuccess}
          type="button"
          variant="ghost"
        />
        <SubmitButton isPending={isPending} label="Update Organisation" />
      </HStack>
    </Form>
  );
};

export { UpdateOrganisationForm };
