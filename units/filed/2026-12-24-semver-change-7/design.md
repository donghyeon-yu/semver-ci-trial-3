# Design

- `COMMA` in `src/internal/re.ts` matches the character before the comma, the comma and the whitespace around it, and looks ahead at the character after it. The look ahead leaves that character to the next match, so `1,2,3` is read whole.
- `Range` replaces the commas of a part before anything else reads the part, so exclusions, hyphen ranges and the cache see a text with spaces. `raw` is made before that and keeps the commas.
- `src/ranges/exclude-affected.ts` splits the `raw` of the range at `||` and reads each part as a range of its own, because a version that one part admits is to be left out of that part only. In loose mode a part can be a text that is no range alone although the whole range is one. Such a part admits no version and stays as it is.
- The exclusions are written at the end of a part, so the text of the author is kept, and a range that `Range` normalizes is not used for the result.
