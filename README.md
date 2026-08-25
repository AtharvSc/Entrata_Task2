# Passenger Office Lift — Path & Stop Calculator

A Node.js utility that calculates the optimal movement path and total travel distance for a passenger office lift using the **LOOK (Elevator)** scheduling algorithm.

---

## Overview

The lift utility determines the most efficient sequence of stops to serve a passenger request along with any optional pending stops. It maintains direction when possible, turns at peak/lowest endpoints, and avoids unnecessary movement.

---

## Setup & Running

### Prerequisites
- Node.js (v18 or higher recommended)

### Installation
No external dependencies are required.

```bash
# Run tests
npm test

# Run CLI with a sample scenario
node cli.js --current 5 --requested 2 --direction UP --pending 7,6,3
```

---

## Input & Output Format

### Input Parameters

| Parameter | Type | Description | Required | Example |
| :--- | :--- | :--- | :--- | :--- |
| `current` | Integer | The floor the lift is currently on | Yes | `5` |
| `requested` | Integer | Floor requested by passenger | Yes | `2` |
| `direction` | String | Current movement direction (`"UP"` or `"DOWN"`) | Yes | `"UP"` |
| `pending` | Array / CSV | Optional list of pending stop floors | No | `7,6,3` |

### Output Structured Response

```javascript
{
  path: [5, 6, 7, 3, 2],
  totalFloorsMoved: 7
}
```

---

## CLI Usage & Examples

```bash
# Example 1: Reversing direction with pending stops
node cli.js --current 5 --requested 2 --direction UP --pending 7,6,3
# Planned stops: [5 -> 6 -> 7 -> 3 -> 2]
# Total movement: 7 floor(s)

# Example 2: Same-floor request
node cli.js --current 5 --requested 5 --direction UP
# Planned stops: [5]
# Total movement: 0 floor(s)

# Example 3: Forward movement in current direction
node cli.js --current 5 --requested 8 --direction UP
# Planned stops: [5 -> 8]
# Total movement: 3 floor(s)
```

---

## Algorithm Explanation (LOOK / SCAN Scheduling)

The path calculation uses the **LOOK Elevator Scheduling Algorithm**:

1. **Input Normalization & Validation**:
   - Validates that `currentFloor`, `requestedFloor`, and `pendingStops` are valid integers.
   - Combines `requestedFloor` with `pendingStops` into a target list.
   - Deduplicates target floors and filters out `currentFloor`.

2. **Same-Floor Handling**:
   - If no distinct target floors remain (e.g. `currentFloor == requestedFloor` with no additional pending stops), returns `path: [currentFloor]` with `totalFloorsMoved: 0`.

3. **Directional Sorting**:
   - **When moving UP**:
     - *In-direction stops* (`floor > current`): Sorted ascending (e.g. `6 -> 7`). Serves upward requests first.
     - *Opposite-direction stops* (`floor < current`): Sorted descending (e.g. `3 -> 2`). Reverses at the peak floor and serves downward requests.
   - **When moving DOWN**:
     - *In-direction stops* (`floor < current`): Sorted descending (e.g. `3 -> 1`). Serves downward requests first.
     - *Opposite-direction stops* (`floor > current`): Sorted ascending (e.g. `8 -> 10`). Reverses at the lowest floor and serves upward requests.

4. **Distance Calculation**:
   - `totalFloorsMoved` is computed as the sum of actual floor distances between consecutive stops in `path`:
     $$\text{totalDistance} = \sum_{i=1}^{n-1} | \text{path}[i] - \text{path}[i-1] |$$

---

## What Was Wrong vs What Was Changed

| Issue in Original Code | Root Cause | Fix Applied |
| :--- | :--- | :--- |
| **Raw list ordering** | Pending stops were processed in the array order they were passed. | Sorted stops in ascending order for UP direction and descending for DOWN direction. |
| **No reversal logic for stops** | Stops behind current direction were appended without proper ordering. | Partitioned stops into `inDirection` and `oppositeDirection` sets, sorting `oppositeDirection` in reverse sequence. |
| **Incorrect total distance** | `totalFloorsMoved` was set to `path.length` (array count). | Replaced with floor-by-floor absolute difference sum `abs(path[i] - path[i-1])`. |
| **Same-floor unnecessary movement** | Same-floor requests built unnecessary path steps. | Added check returning immediately `path: [currentFloor], totalFloorsMoved: 0`. |
| **Duplicate stops** | Repeating pending stops created duplicate path entries. | Normalized target array using `Set()` deduplication. |

---

## Edge Cases Covered

1. **Same-floor request**: Returns starting floor with `0` movement.
2. **Reverse direction request**: Reverses direction after reaching peak/lowest in-direction stop.
3. **Unordered pending stops**: Automatically sorted according to elevator traversal.
4. **Duplicate pending stops**: Deduplicated prior to routing.
5. **Empty pending stops**: Works seamlessly for point-to-point passenger requests.
6. **Invalid Inputs**: Throws explicit validation errors for non-integer inputs or invalid directions.

---

## Trade-offs & Assumptions

- **Single Elevator Scope**: Utility models a single lift car operating in a multi-story building.
- **Unlimited Floor Range**: No artificial min/max floor boundaries imposed (supports negative/basement floors like -1, 0, 1).
- **Static Request Snapshots**: Calculates route based on immediate snapshot of pending requests.
