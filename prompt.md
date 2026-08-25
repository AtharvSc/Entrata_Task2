# Prompts Log — Task 2: Passenger Office Lift

## Prompt 1: Understand and Fix the Existing Lift Implementation

> You are working on a coding challenge repository. The task is Task 2: "Passenger Office Lift".
>
> This is primarily a debugging and algorithm-correction task.
>
> Before changing anything, inspect the repository carefully and understand how the current implementation works. Identify how the lift, floors, requests, direction, and pending stops are represented. Find where the path calculation happens, how stops are selected, how total movement is calculated, how the CLI/application uses the algorithm, and what the existing tests expect.
>
> Run the existing tests first and reproduce the current issue.
>
> The goal is to fix the actual problem while keeping the implementation simple and consistent with the existing repository. Do not immediately replace the existing lift algorithm with a completely new implementation.
>
> Make sure the implementation correctly handles:
>
> * Same-floor requests without unnecessary movement
> * Requests in the current direction
> * Requests that require reversing direction
> * Multiple pending stops
> * Pending stops provided in an unordered list
> * Duplicate stops
> * A requested floor that is already a pending stop
> * Empty pending stops
> * Invalid floor or direction input
> * Correct total floor movement
>
> Use actual floor distance rather than array position or the number of stops. For two floors, the distance is `abs(a - b)`.
>
> When selecting stops, consider the current lift direction and the actual floor positions. Do not simply follow the order in which pending stops were provided.
>
> Keep the algorithm readable and easy to explain. Avoid unnecessary dependencies, abstractions, or overengineering.
>
> After implementing the fix, run the existing tests and verify the behavior with representative scenarios.

## Prompt 2: Add Regression Tests

> Add focused regression tests for the lift routing behavior using the existing test setup.
>
> Cover the important scenarios from the task requirements:
>
> 1. Same-floor request
> 2. Request in the current direction
> 3. Request behind the current direction
> 4. Reverse-direction movement
> 5. Multiple pending stops
> 6. Unordered pending stops
> 7. Duplicate pending stops
> 8. Requested floor already present in pending stops
> 9. Empty pending-stop list
> 10. Invalid direction
> 11. Invalid floor input
> 12. Correct total floor distance
>
> Test observable behavior rather than relying unnecessarily on internal implementation details.
>
> Keep the tests simple and consistent with the existing repository.

## Prompt 3: Final Debugging and Verification

> Review the current lift implementation against the task requirements and the regression tests.
>
> Fix any remaining issues in the routing logic without unnecessarily rewriting working code.
>
> Pay particular attention to:
>
> * Correct stop ordering based on lift direction
> * Direction reversal when required
> * Duplicate stops
> * Same-floor requests
> * Pending stops supplied in arbitrary order
> * Avoiding unnecessary repeated visits to the requested floor
> * Accurate total floors moved using the difference between consecutive floors
> * Invalid input handling
>
> Run the complete test suite after the changes. Also run the CLI/sample scenario and manually verify several normal and edge-case scenarios.
>
> Check for build, compilation, or lint errors and make sure unrelated functionality has not been broken.
>
> Finally, update the README if necessary with a concise explanation of the bug, the fix, how to run the project, the input/output format, and important edge cases.
>
> Provide a final summary of what was wrong, what was changed, files modified, tests added, commands executed, and any assumptions or remaining limitations.
