# Design

- `src/internal/re.ts` gets PRERELEASEWILDCARD and PRERELEASEWILDCARDLOOSE at the end of its list, so that the numbers of the other expressions stay.
- `parseComparator` of `src/classes/range.ts` rewrites a wildcard before carets, tildes and x-ranges. What it leaves is comparators, carets and tildes with whole versions, which the rewritings after it read as before, so none of them knows of wildcards.
- The lowest version has `0` in place of `*`, because `0` is the lowest identifier.
- The first version past a wildcard raises the last identifier before it. `-` is the lowest character of an identifier, so no identifier lies between `beta` and `beta-`, and `<2.0.0-beta-` keeps `beta2` and `nightly` out.
- An identifier of digits is raised as a `BigInt`, so that one above `Number.MAX_SAFE_INTEGER` is raised by one too.
- A hyphen range with a wildcard is not read: its two expressions do not match one, and the `-` between the versions throws as an invalid comparator.
