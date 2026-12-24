# Design

- `foldCase` of `semver/internal/fold-case` gives a text or an identifier with small letters when the options have `ignoreCase`, and as it is otherwise. Each comparison folds what it compares, and no text that is kept is folded. `compareIdentifiers` takes no options and stays as it is.
- `SemVer` and `Range` hold the flag `ignoreCase`, and read a `SemVer` or a `Range` again when the flag differs. The key of the cache of sets holds the flag, because the comparators of a set hold their options.
- `inc` takes the identifier from the prerelease when it is found there with the flag, so that its case stays also where what follows it is dropped.
- `minVersion` and `outside` compared some versions without the options; they pass them now.
- `Comparator.intersects` and `subset` told the same version by its text or by its object; they compare the folded texts, so that a set of one version in two cases is not taken for an empty one.
- `Comparator` returns a comparator that has the same `loose`, as before: the spec names no flag `ignoreCase` for it.
