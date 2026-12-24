# Design

- `Range` reads each part of its text with `parsePart`. It takes the texts that `EXCLUSION` or `EXCLUSIONLOOSE` matches out of the part and reads the rest with `parseRange`, which is unchanged. A part without an exclusion goes to `parseRange` as it is, so it keeps its shared set in the cache.
- Each exclusion splits each set of the part in two, with the comparators that `<` and `>` with the partial version are read into. No comparator with the operator `!=` exists, so `subset`, `outside`, `minVersion`, `intersects` and the others need no case for it.
- The partial version is written again from the captured numbers and prerelease, not cut from the text, because a prefix such as the second `=` of `!==1.2.3` would turn `<` into `<=`.
- `narrowestSet` keeps the highest lower bound and the lowest upper bound of a set, or its version without an operator, and drops a set that no version meets. Without it the sets of several exclusions would hold bounds that say nothing, and the sets would double with each exclusion.
- `higherGT` and `lowerLT` move from `subset` to `semver/internal/bounds`, where `Range` uses them too: `subset` imports `Range`, so `Range` does not import from it.
- `minVersion` stays as its requirement has it: it returns `null` when the lowest version that the sets give is not in the range, as for `>=1.2.3 !=1.2.3 !=1.2.4`.
