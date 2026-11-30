import { readFileSync } from "node:fs";
import path from "node:path";

const webRoot = import.meta.dirname;
const astryxCoreDir = path.join(webRoot, "node_modules/@astryxdesign/core");

interface ExportEntry {
  source?: string;
}

const readAstryxCoreExports = (): Record<string, ExportEntry | string> => {
  const raw = readFileSync(path.join(astryxCoreDir, "package.json"), "utf8");
  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      !("exports" in parsed) ||
      typeof parsed.exports !== "object" ||
      parsed.exports === null ||
      Array.isArray(parsed.exports)
    ) {
      throw new Error("astryx core package.json is missing an exports map");
    }
    return parsed.exports as Record<string, ExportEntry | string>;
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error("astryx core package.json is not valid JSON", {
        cause: error,
      });
    }
    throw error;
  }
};

const astryxCoreExports = readAstryxCoreExports();

const astryxSourceAliases = Object.fromEntries(
  Object.entries(astryxCoreExports).flatMap(([key, value]) => {
    if (typeof value !== "object" || typeof value.source !== "string") {
      return [];
    }
    const spec =
      key === "." ? "@astryxdesign/core" : `@astryxdesign/core/${key.slice(2)}`;
    return [[spec, `./node_modules/@astryxdesign/core/${value.source}`]];
  }),
);

const getStylexRsOptions = (dev: boolean) => ({
  aliases: {
    "@/*": [path.join(webRoot, "src/*")],
    "@astryxdesign/core": [astryxCoreDir],
    "@astryxdesign/core/*": [path.join(astryxCoreDir, "*")],
  },
  dev,
  unstable_moduleResolution: { type: "commonJS" as const },
});

export { astryxSourceAliases, getStylexRsOptions };
