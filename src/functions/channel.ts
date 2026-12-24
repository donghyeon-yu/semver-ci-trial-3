import type { SemVer } from "semver/classes/semver";
import { parse } from "semver/functions/parse";
import type { OptionsOrLoose } from "semver/internal/parse-options";

const digitsOnly = /^[0-9]+$/;

export const channel = (version: SemVer | string, options?: OptionsOrLoose) => {
  const parsed = parse(version, options);
  if (!parsed) {
    return null;
  }
  const identifiers = parsed.prerelease.join(".").split(".");
  const firstNumber = identifiers.findIndex((identifier) => digitsOnly.test(identifier));
  const name = firstNumber === -1 ? identifiers : identifiers.slice(0, firstNumber);
  return name.join(".") || null;
};
