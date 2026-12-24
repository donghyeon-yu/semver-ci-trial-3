# Proposal

## Why

Pipelines that publish prereleases of the same version side by side take the same number, because `inc` knows only the version that it is given and not the versions that are published. A base other than `0` and `1` is also read as `1`, so a channel that goes on from another registry cannot go on from its last number.

## What Changes

- `inc` takes any whole number below `MAX_SAFE_INTEGER` as the base of a prerelease, raises a lower number of the prerelease to it, and throws when the base is not such a number.
- `nextInChannel(versions, version, options)` returns the next version of the channel of `version` that no one of `versions` takes, and the package exports it from its root.
