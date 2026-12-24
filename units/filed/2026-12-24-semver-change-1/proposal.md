# Proposal

## Why

Firmware is built again under the same version with another toolchain, as `1.4.0+7` and then `1.4.0+8`. Build metadata does not count for precedence, which is right as the default, but an update server has to tell the two builds apart. Without an option for it, `compare` calls them equal, `maxSatisfying` gives the one that stands first, `>=1.4.0+7` admits `1.4.0+6`, and `valid` drops the build.

## What Changes

- The option `includeBuild`, beside `includePrerelease`, makes build metadata count wherever a version, a comparator or a range is read with it: in the text of a version, in comparisons, in the bounds of ranges and in the functions on ranges.
- An increment under it gives a version without build metadata, and so does a truncation to `major`, `minor` or `patch`.
- Without the option nothing changes.
