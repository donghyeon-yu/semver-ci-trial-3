import { Range } from "semver/classes/range";
import type { SemVer } from "semver/classes/semver";
import { compare } from "semver/functions/compare";
import { parse } from "semver/functions/parse";
import { satisfies } from "semver/functions/satisfies";
import type { OptionsOrLoose } from "semver/internal/parse-options";

export const excludeAffected = (
  versions: (SemVer | string)[],
  range: Range | string,
  affected: Range | string,
  options?: OptionsOrLoose
) => {
  const { raw } = new Range(range, options);
  const affectedVersions = sortedAffectedVersions(versions, new Range(affected, options), options);
  return raw
    .split("||")
    .map((part) => excludeFromPart(part, affectedVersions, options))
    .join("||");
};

const sortedAffectedVersions = (versions: (SemVer | string)[], affected: Range, options?: OptionsOrLoose) => {
  const byVersion = new Map<string, SemVer>();
  for (const version of versions) {
    const parsed = parse(version, options);
    if (parsed && affected.test(parsed)) {
      byVersion.set(parsed.version, parsed);
    }
  }
  return [...byVersion.values()].sort((a, b) => compare(a, b, options));
};

const excludeFromPart = (part: string, affectedVersions: SemVer[], options?: OptionsOrLoose) => {
  const exclusions = affectedVersions
    .filter((version) => satisfies(version, part, options))
    .map(({ version }) => `!=${version}`);
  if (!exclusions.length) {
    return part;
  }
  const text = part.trimEnd();
  return (text ? `${text} ` : "") + exclusions.join(" ") + part.slice(text.length);
};
