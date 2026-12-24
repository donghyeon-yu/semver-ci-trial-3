# Proposal

## Why

Whoever serves updates by channel cuts the channel out of a prerelease with a regular expression of their own, and it breaks on a version such as `2.0.0-beta.3.hotfix` and on a timestamp. The library reads versions already, so it can name the channel, write the range that an installed version follows, and find the newest version of a list to offer.

## What Changes

- `channel(version, options)` returns the name of the channel of a version, or `null`.
- `channelRange(version, options)` returns, as a text that can be stored, the range that an installed version follows: its own channel up to its release, or a caret range for a release.
- `newestInChannel(versions, version, options)` returns the highest version of a list in that range, or `null`.
- The package exports the three from its root.
