# Design

- `SemVer.inc` checks the base beside the identifier, before it changes a field, so a base that is refused leaves the version as it was. The base is checked as text, which takes `42` and `"42"` alike and refuses a sign, a fraction and an exponent.
- A number of the prerelease becomes the higher of the base and the number after it. A pipeline can thus give the same base on each run.
- `nextInChannel` is a file of its own in `src/functions/`. It reads the channel with `channel`, so both agree on where a channel ends. With `ignoreCase` it compares the channels without their case, because a version that differs in case only is then equal to one that is taken.
- The numbers are compared as `BigInt`, because a prerelease may hold a number that is larger than a safe integer, such as a time stamp, which the version keeps as text.
- `nextInChannel` returns a text and reserves nothing: two pipelines that read the same list get the same number, and the registry refuses the second one.
