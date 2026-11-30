import { defineConfig } from "@neon/config/v1";

/**
 * Attachment object storage only.
 * Project: weathered-morning-81976368 (aws-ap-southeast-1).
 * The Sydney database project stays untouched, and Auth stays off.
 */
export default defineConfig({
  buckets: {
    attachments: {
      access: "private",
    },
  },
});
