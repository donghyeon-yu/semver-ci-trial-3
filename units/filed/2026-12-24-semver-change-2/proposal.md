# Proposal

## Why

NuGet compares the labels of a prerelease without regard to case, so `1.0.0-RC.1` and `1.0.0-rc.1` are one version there. `semver` takes them for two and puts `1.0.0-RC.1` before `1.0.0-beta.2`. A mirror of NuGet packages therefore downloads a package twice, `satisfies` turns down versions that NuGet accepts, and `inc` starts again at `rc.0` when the label was written `RC`.

## What Changes

- An option `ignoreCase` that versions, comparators, ranges and the functions on them follow. The texts keep the case in which they were written.
- A function `compareIgnoreCase(a, b)` to hand to `sort`, exported from the root.
