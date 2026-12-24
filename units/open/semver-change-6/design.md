# Design

- `src/functions/channel.ts` reads the version with `parse` and takes the identifiers before the first one made of digits only. It tests the text of each identifier and not its type, because the prerelease of a `SemVer` keeps a number that is not a safe integer as a text. It splits the joined prerelease again, because `inc` can leave an identifier that holds a `.`, such as `rc.1`, as one item of that array.
- `src/ranges/channel-range.ts` writes the text from the parsed version, so that build metadata and the prefix of a loose version are left out of a range that is stored. The part `<release>-<channel>.*` keeps other channels out, which a lower bound alone does not: `rc` is above `beta`. The release is a second set, because the first admits prereleases only.
- `src/ranges/newest-in-channel.ts` hands that range to `maxSatisfying`, so that a version is chosen in one way in the library.
- The text of a range of prereleases, `2.0.0-beta.*` and `2.0.0-*`, is read by `Range`. This unit writes it and does not change how it is read.
