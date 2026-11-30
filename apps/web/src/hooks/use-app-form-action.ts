"use client";

import { useAction, useStateAction } from "next-safe-action/hooks";
import { toast } from "sonner";

type AppAction = Parameters<typeof useAction>[0];
type AppStateAction = Parameters<typeof useStateAction>[0];
type AnySafeAction = (...args: never[]) => Promise<unknown>;

interface AppFormActionOptions<Data> {
  onError?: (message: string | undefined) => void;
  onSuccess?: (data: Data) => void;
  toast?: boolean;
}

const messageOf = (data: unknown): string | undefined => {
  if (!data || typeof data !== "object" || !("message" in data)) {
    return;
  }
  const { message } = data;
  return typeof message === "string" && message.length > 0
    ? message
    : undefined;
};

const serverMessage = (error: { serverError?: unknown }): string | undefined =>
  typeof error.serverError === "string" ? error.serverError : undefined;

const useAppAction = <Data = unknown>(
  action: AnySafeAction,
  options: AppFormActionOptions<Data> = {},
) =>
  useAction(action as AppAction, {
    onError: ({ error }) => {
      const message = serverMessage(error);
      if (options.toast !== false && message) {
        toast.error(message);
      }
      options.onError?.(message);
    },
    onSuccess: ({ data }) => {
      const message = messageOf(data);
      if (options.toast !== false && message) {
        toast.success(message);
      }
      options.onSuccess?.(data as Data);
    },
    throwOnNavigation: true,
  });

const useAppFormAction = <Data = unknown>(
  action: AnySafeAction,
  options: AppFormActionOptions<Data> = {},
) =>
  useStateAction(action as AppStateAction, {
    onError: ({ error }) => {
      const message = serverMessage(error);
      if (options.toast !== false && message) {
        toast.error(message);
      }
      options.onError?.(message);
    },
    onSuccess: ({ data }) => {
      const message = messageOf(data);
      if (options.toast !== false && message) {
        toast.success(message);
      }
      options.onSuccess?.(data as Data);
    },
    throwOnNavigation: true,
  });

export { useAppAction, useAppFormAction };
