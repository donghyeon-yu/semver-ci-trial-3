# Proposal

## Why

To keep one broken release out of `^1.0.0`, a range has to be split by hand into `>=1.0.0 <1.2.3 || >1.2.3 <2.0.0`, which is easily written wrong, and more so with several broken releases or a whole minor version. `!=1.2.3`, which says it in other package managers, throws `Invalid comparator`. A form that offers the operators of a range has to keep their list by hand.

## What Changes

- A part of a range leaves out each version, full or partial, that follows `!=`.
- The functions on ranges go by it, since it is read into sets of the comparators that exist.
- `RANGE_OPERATORS`, the list of the operators of a range, is exported from the root.
- `EXCLUSION` and `EXCLUSIONLOOSE` are added at the end of the regular expressions, so that the numbers of the others stay.
