# Design

- Each function changes the parts of the `SemVer` that it is given and returns nothing. `inc` writes `version` and `raw` once, after the parts are changed.
- `inc` keeps the check of the identifier, because it comes before any change and depends on the mode of the version.
- `premajor`, `preminor` and `prepatch` empty the prerelease first, so that `incrementRelease` raises the number in each case, and then call `incrementPrerelease`.
- A release type that `inc` does not know goes to `incrementRelease`, which throws the error for it, so the message is written in one place.
- The two files import `SemVer` as a type only, so no module loads in a circle.
