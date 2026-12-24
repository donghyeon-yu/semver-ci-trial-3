import type { SemVer } from "semver/classes/semver";
import { channel } from "semver/functions/channel";
import { parse } from "semver/functions/parse";
import { foldCase } from "semver/internal/fold-case";
import { parseOptions } from "semver/internal/parse-options";
import type { OptionsOrLoose } from "semver/internal/parse-options";

const numberAfter = (name: string, version: SemVer) => {
  const number = version.prerelease[name.split(".").length];
  return number === undefined ? undefined : BigInt(number);
};

export const nextInChannel = (
  versions: (SemVer | string)[],
  version: SemVer | string,
  options?: OptionsOrLoose
) => {
  const wanted = parse(version, options);
  const name = wanted && channel(wanted);
  if (!wanted || name === null) {
    return null;
  }

  const parsedOptions = parseOptions(options);
  const isInChannel = (other: SemVer) =>
    wanted.compareMain(other) === 0 && foldCase(channel(other) ?? "", parsedOptions) === foldCase(name, parsedOptions);

  let next = numberAfter(name, wanted) ?? 0n;
  for (const published of versions) {
    const parsed = parse(published, options);
    if (!parsed || !isInChannel(parsed)) {
      continue;
    }
    const taken = numberAfter(name, parsed);
    if (taken !== undefined && taken >= next) {
      next = taken + 1n;
    }
  }
  return `${wanted.major}.${wanted.minor}.${wanted.patch}-${name}.${next}`;
};
