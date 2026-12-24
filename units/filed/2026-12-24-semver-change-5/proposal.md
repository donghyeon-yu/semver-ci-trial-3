# Proposal

## Why

Prereleases are published in channels, such as every `2.0.0-beta` build, and a range cannot name one channel. `2.0.0-beta.*` throws, and `>=2.0.0-beta.0 <2.0.0-rc.0` also admits versions of other channels that sort between the two, such as `2.0.0-nightly.5`.

## What Changes

- A comparator of a range may have a prerelease that ends with `*`: `2.0.0-beta.*` stands for every prerelease that begins with `beta.`, and `2.0.0-*` for every prerelease of `2.0.0`.
- Such a wildcard is read alone and after `<`, `>`, `<=`, `>=`, `=`, `~`, `~>` and `^`.
- `semver/internal/re` names two more expressions, PRERELEASEWILDCARD and PRERELEASEWILDCARDLOOSE.
