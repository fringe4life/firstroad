"use client";

import { Text } from "@astryxdesign/core/Text";
import { Form } from "@/components/form/form";
import { SubmitButton } from "@/components/form/submit-button";
import { TextField } from "@/components/form/text-field";
import { useAppFormAction } from "@/hooks/use-app-form-action";
import { firstFieldError, formString } from "@/lib/form-data";
import { createOrganisation } from "../actions/create-organisation";

const CreateOrganisationForm = () => {
  const { formAction, input, isPending, result } = useAppFormAction(
    createOrganisation,
    {
      toast: false,
    },
  );

  return (
    <Form action={formAction}>
      <TextField
        defaultValue={formString(input, "name")}
        error={firstFieldError(result.validationErrors, "name")}
        htmlName="name"
        isRequired
        label="Organisation name"
        placeholder="Amazon"
      />
      {typeof result.serverError === "string" ? (
        <Text type="supporting">{result.serverError}</Text>
      ) : null}
      <SubmitButton isPending={isPending} label="Create Organisation" />
    </Form>
  );
};

export { CreateOrganisationForm };
