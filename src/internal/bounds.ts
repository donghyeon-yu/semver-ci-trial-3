import type { Comparator } from "semver/classes/comparator";
import { compare } from "semver/functions/compare";
import type { Options } from "semver/internal/parse-options";

export const higherGT = (a: Comparator | undefined, b: Comparator, options: Options) => {
  if (!a) {
    return b;
  }
  const comp = compare(a.semver, b.semver, options);
  if (comp > 0) {
    return a;
  }
  if (comp < 0) {
    return b;
  }
  return b.operator === ">" && a.operator === ">=" ? b : a;
};

export const lowerLT = (a: Comparator | undefined, b: Comparator, options: Options) => {
  if (!a) {
    return b;
  }
  const comp = compare(a.semver, b.semver, options);
  if (comp < 0) {
    return a;
  }
  if (comp > 0) {
    return b;
  }
  return b.operator === "<" && a.operator === "<=" ? b : a;
};
