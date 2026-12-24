import type { Identifier, IdentifierBase, SemVer } from "semver/classes/semver";
import { foldCase } from "semver/internal/fold-case";
import { compareIdentifiers } from "semver/internal/identifiers";
import type { Options } from "semver/internal/parse-options";

const isPrereleaseIdentifier = (prerelease: Identifier[], identifier: string, options: Options) => {
  const identifiers = identifier.split(".");
  if (identifiers.length > prerelease.length) {
    return false;
  }

  for (let i = 0; i < identifiers.length; i++) {
    if (compareIdentifiers(foldCase(prerelease[i], options), foldCase(identifiers[i], options)) !== 0) {
      return false;
    }
  }

  return true;
};

export const incrementPrerelease = (version: SemVer, identifier?: string, identifierBase?: IdentifierBase) => {
  const base = Number(identifierBase ?? 0);

  if (version.prerelease.length === 0) {
    version.prerelease = [base];
  } else {
    let i = version.prerelease.length;
    while (--i >= 0) {
      const item = version.prerelease[i];
      if (typeof item === "number") {
        version.prerelease[i] = Math.max(item + 1, base);
        i = -2;
      }
    }
    if (i === -1) {
      const written = version.prerelease.join(".");
      if (foldCase(identifier, version.options) === foldCase(written, version.options) && identifierBase === false) {
        throw new Error("invalid increment argument: identifier already exists");
      }
      version.prerelease.push(base);
    }
  }

  if (identifier) {
    const isPresent = isPrereleaseIdentifier(version.prerelease, identifier, version.options);
    const length = identifier.split(".").length;
    const label =
      isPresent && version.options.ignoreCase ? version.prerelease.slice(0, length).join(".") : identifier;
    let prerelease: Identifier[] = [label, base];
    if (identifierBase === false) {
      prerelease = [label];
    }
    if (isPresent) {
      const prereleaseBase = version.prerelease[length];
      if (Number.isNaN(Number(prereleaseBase))) {
        version.prerelease = prerelease;
      }
    } else {
      version.prerelease = prerelease;
    }
  }
};
