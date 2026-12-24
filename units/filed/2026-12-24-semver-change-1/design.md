# Design

- `SemVer` has `includeBuild`. Its `format` writes the build into `version` under the flag, so `valid`, `clean`, the `value` of a comparator and the text of a range name the build without code of their own. `compare` falls back to `compareBuild` under the flag, so each function on top of `compare` orders builds.
- `semver/internal/version-text` gives the text from which a `SemVer` is read again. It adds the build when the options ask for it and the `SemVer` was read without it. The constructor of `SemVer` and `truncate` use it.
- A comparator hands `loose` and `includeBuild` to its version, and hands on `loose` alone when `includeBuild` is not set, so that the options of that version stay as they were.
- A range under the flag removes the build only from a text that does not start with three numbers, before the hyphen range is rewritten. The expressions of partial versions read a build after three parts only, so `1.4+7` would otherwise not be read. The tilde, caret and hyphen rewritings put the captured build into their bounds.
- The key of the cache of sets has a third bit, `FLAG_INCLUDE_BUILD`.
- `minVersion` reads its versions with the flag of the range, and `outside` gives the options to each of its comparisons.
- `parse` returns a `SemVer` as it is, whatever the options, so `valid` of a `SemVer` that was read without the flag gives its text without the build.
