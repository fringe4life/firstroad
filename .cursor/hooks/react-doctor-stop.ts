#!/usr/bin/env bun

import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

interface StopInput {
  loop_count?: number;
  status?: string;
}

interface DoctorDiagnostic {
  filePath: string;
  line: number;
  message: string;
  plugin: string;
  rule: string;
  title?: string;
}

interface DoctorReport {
  diagnostics?: DoctorDiagnostic[];
}

const empty = (): void => {
  process.stdout.write("{}\n");
};

const readInput = async (): Promise<StopInput> => {
  const raw = await Bun.stdin.text();
  if (raw.trim() === "") {
    return {};
  }
  try {
    return JSON.parse(raw) as StopInput;
  } catch {
    return { status: "error" };
  }
};

const formatFinding = (diagnostic: DoctorDiagnostic): string => {
  const rule = `${diagnostic.plugin}/${diagnostic.rule}`;
  const summary = diagnostic.title ?? diagnostic.message;
  return `- ${diagnostic.filePath}:${diagnostic.line} (${rule}): ${summary}`;
};

const input = await readInput();

if (input.status !== undefined && input.status !== "completed") {
  empty();
} else if ((input.loop_count ?? 0) > 0) {
  empty();
} else {
  const reportPath = join(
    await mkdtemp(join(tmpdir(), "react-doctor-stop-")),
    "report.json",
  );
  const proc = Bun.spawn(
    [
      "bunx",
      "react-doctor@latest",
      "--offline",
      "--scope",
      "changed",
      "--include-untracked",
      "--json",
      "--json-out",
      reportPath,
      "--blocking",
      "none",
      "--no-score",
    ],
    { stderr: "ignore", stdout: "ignore" },
  );

  if ((await proc.exited) === 0) {
    const report = (await Bun.file(reportPath).json()) as DoctorReport;
    const diagnostics = report.diagnostics ?? [];
    if (diagnostics.length === 0) {
      empty();
    } else {
      const preview = diagnostics.slice(0, 12).map(formatFinding);
      const extra =
        diagnostics.length > 12
          ? `\n- …and ${diagnostics.length - 12} more`
          : "";
      const followup_message = `React Doctor found ${String(diagnostics.length)} issue(s) in changed files. Fix them. Do not revert ClientDateValue to useEffect or useSyncExternalStore.\n${preview.join("\n")}${extra}`;
      process.stdout.write(`${JSON.stringify({ followup_message })}\n`);
    }
  } else {
    empty();
  }
}
