/** Serializable payload for repopulating form fields. Must be plain object for Server Action → Client. */
type ActionStatePayload = Record<string, string>;

export interface ActionState<T = unknown> {
  data?: T;
  fieldErrors: Record<string, string[] | undefined>;
  message: string;
  /** Plain object only (FormData/File/Date/Map cannot be passed to Client Components). */
  payload?: ActionStatePayload;
  status?: "SUCCESS" | "ERROR";
  timestamp: number;
}
