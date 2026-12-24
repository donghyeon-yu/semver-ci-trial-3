# Proposal

## Why

The advisories of GitHub and the manifests of Cargo join comparators with commas, which a range does not read, so each caller has to replace them before each call. And there is no way to write a range without the published versions that an advisory names, while the rest of the range stays as its author wrote it.

## What Changes

- A comma between two comparators of a part of a range is read as a space. `raw` keeps the commas. A comma without a comparator on each side is still not read.
- `excludeAffected(versions, range, affected, options)` returns the text of a range with `!=` and the version added, in each part, for each affected published version that the part admits.
- `COMMA` is added to the named regular expressions, after `EXCLUSIONLOOSE`.
