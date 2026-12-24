import type { SemVer } from "semver/classes/semver";
import type { Options } from "semver/internal/parse-options";

export const versionText = (version: SemVer, options: Options) =>
  options.includeBuild && !version.includeBuild && version.build.length
    ? `${version.version}+${version.build.join(".")}`
    : version.version;
