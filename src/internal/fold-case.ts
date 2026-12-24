import type { Options } from "semver/internal/parse-options";

export const foldCase = <Text extends string | number>(text: Text, options: Options) =>
  options.ignoreCase && typeof text === "string" ? text.toLowerCase() : text;
