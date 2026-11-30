"use server";

import { headers } from "next/headers";
import { RedirectType, redirect } from "next/navigation";
import { object } from "valibot";
import { auth } from "@/lib/auth";
import { actionClient, failAuth } from "@/lib/safe-action";
import { homePath } from "@/path";

const signOutSchema = object({});

const signOut = actionClient.inputSchema(signOutSchema).action(async () => {
  try {
    await auth.api.signOut({
      headers: await headers(),
    });
  } catch (error) {
    failAuth(signOutSchema, error);
  }

  redirect(homePath(), RedirectType.replace);
});

export { signOut };
