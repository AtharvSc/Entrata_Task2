# Prompts Log — Task 2: Passenger Office Lift

## Prompt 1: Project Setup & Baseline Buggy Implementation
> "Inspect the task requirements for Task 2 'Passenger Office Lift'. Initialize a clean Node.js project with zero external dependencies. Create an initial implementation of `src/lift.js` with known elevator routing bugs (unsorted stops, duplicate stops, same-floor unnecessary movement, incorrect distance formula based on array length) and a CLI wrapper in `cli.js`."

## Prompt 2: Regression Test Suite
> "Create a test suite in `test/lift.test.js` using Node.js built-in `node:test` and `node:assert`. Include test cases covering: same-floor requests, in-direction requests, reverse-direction requests, unordered pending stops, duplicate pending stops, requested floor already in pending stops, empty pending stops list, invalid directions, invalid floor inputs, and accurate floor distance calculation."

## Prompt 3: Debugging & Algorithm Correction (LOOK Algorithm)
> "Fix `src/lift.js` to correctly determine shortest/efficient lift movement. Implement LOOK elevator scheduling logic:
> 1. Validate inputs (floors as integers, direction as UP/DOWN).
> 2. Handle same-floor requests (`current == requested`) by returning `path: [currentFloor]` and `totalFloorsMoved: 0`.
> 3. Deduplicate target floors.
> 4. Separate stops into in-direction and opposite-direction targets.
> 5. Sort in-direction stops (ascending for UP, descending for DOWN) and opposite-direction stops (descending for DOWN, ascending for UP).
> 6. Calculate total movement using absolute differences between consecutive floors: `sum(|path[i] - path[i-1]|)`.
> Ensure all 12 test cases pass."
