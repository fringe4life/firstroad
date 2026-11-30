#!/usr/bin/env bun

import { spawnSync } from "node:child_process";

interface StopHookInput {
  loop_count?: number;
  status?: string;
}

interface FallowAuditAttribution {
  complexity_introduced?: number;
  dead_code_introduced?: number;
  duplication_introduced?: number;
}

interface FallowAuditReport {
  attribution?: FallowAuditAttribution;
  verdict?: string;
}

const empty = (): never => {
  process.stdout.write("{}\n");
  process.exit(0);
};

let input: StopHookInput;
try {
  input = (await Bun.stdin.json()) as StopHookInput;
} catch {
  empty();
}

if (input.status !== "completed") {
  empty();
}

const result = spawnSync(
  "bunx",
  ["fallow", "audit", "--format", "json", "--quiet", "--gate-marker", "agent"],
  {
    encoding: "utf8",
    env: { ...process.env, FALLOW_AGENT_SOURCE: "cursor" },
  },
);

const exitCode = result.status;
if (exitCode !== 0 && exitCode !== 1) {
  empty();
}

let report: FallowAuditReport;
try {
  report = JSON.parse(result.stdout) as FallowAuditReport;
} catch {
  empty();
}

if (report.verdict !== "fail") {
  empty();
}

const attribution = report.attribution ?? {};
const followup = [
  "Fallow audit failed on the changed files (new-only gate).",
  `Introduced findings — dead-code: ${attribution.dead_code_introduced ?? "unknown"}, complexity: ${attribution.complexity_introduced ?? "unknown"}, duplication: ${attribution.duplication_introduced ?? "unknown"}.`,
  "Fix those introduced findings, then stop. Do not expand scope.",
].join(" ");

process.stdout.write(`${JSON.stringify({ followup_message: followup })}\n`);
