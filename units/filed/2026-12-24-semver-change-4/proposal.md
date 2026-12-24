# Proposal

## Why

A release tool that adds release types of its own needs the arithmetic of an increment, which is all inside the method `inc` of `SemVer`. The method calls itself and writes the text of the version again at each step, so no part of it can be called alone.

## What Changes

- `incrementRelease(version, release)` of `semver/internal/increment-release` raises the numbers of a version for `major`, `minor`, `patch` and `release`.
- `incrementPrerelease(version, identifier, identifierBase)` of `semver/internal/increment-prerelease` raises the prerelease of a version.
- `inc` calls them. What a caller of `inc` sees stays the same, the errors included.
