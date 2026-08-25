const { describe, it } = require("node:test");
const assert = require("node:assert");
const { calculateLiftPath } = require("../src/lift");

describe("Passenger Office Lift Path Calculator", () => {
  // Scenario 1: Same-floor request
  it("1. should handle same-floor request without movement", () => {
    const result = calculateLiftPath(5, 5, "UP");
    assert.deepStrictEqual(result.path, [5]);
    assert.strictEqual(result.totalFloorsMoved, 0);
  });

  // Scenario 2: Request in current direction (UP)
  it("2. should serve request in current direction (UP)", () => {
    const result = calculateLiftPath(5, 8, "UP");
    assert.deepStrictEqual(result.path, [5, 8]);
    assert.strictEqual(result.totalFloorsMoved, 3);
  });

  // Scenario 3: Request in current direction (DOWN)
  it("3. should serve request in current direction (DOWN)", () => {
    const result = calculateLiftPath(8, 5, "DOWN");
    assert.deepStrictEqual(result.path, [8, 5]);
    assert.strictEqual(result.totalFloorsMoved, 3);
  });

  // Scenario 4: Request behind current direction (UP -> reverse to lower floor)
  it("4. should handle request behind current direction when moving UP", () => {
    const result = calculateLiftPath(5, 2, "UP");
    assert.deepStrictEqual(result.path, [5, 2]);
    assert.strictEqual(result.totalFloorsMoved, 3);
  });

  // Scenario 5: Request behind current direction (DOWN -> reverse to higher floor)
  it("5. should handle request behind current direction when moving DOWN", () => {
    const result = calculateLiftPath(5, 8, "DOWN");
    assert.deepStrictEqual(result.path, [5, 8]);
    assert.strictEqual(result.totalFloorsMoved, 3);
  });

  // Scenario 6: Multiple pending stops (unordered)
  it("6. should order multiple pending stops logically according to direction and reversal", () => {
    // Current: 5, Requested: 2, Direction: UP, Pending: [7, 6, 3]
    // Moving UP: serve 6, 7 (highest peak floor 7), then reverse DOWN: serve 3, 2
    const result = calculateLiftPath(5, 2, "UP", [7, 6, 3]);
    assert.deepStrictEqual(result.path, [5, 6, 7, 3, 2]);
    // 5->6 (1) + 6->7 (1) + 7->3 (4) + 3->2 (1) = 7
    assert.strictEqual(result.totalFloorsMoved, 7);
  });

  // Scenario 7: Duplicate pending stops
  it("7. should deduplicate pending stops", () => {
    const result = calculateLiftPath(5, 8, "UP", [6, 6, 7, 7]);
    assert.deepStrictEqual(result.path, [5, 6, 7, 8]);
    assert.strictEqual(result.totalFloorsMoved, 3);
  });

  // Scenario 8: Requested floor already present in pending stops
  it("8. should handle requested floor already present in pending stops without duplicating", () => {
    const result = calculateLiftPath(5, 8, "UP", [6, 8]);
    assert.deepStrictEqual(result.path, [5, 6, 8]);
    assert.strictEqual(result.totalFloorsMoved, 3);
  });

  // Scenario 9: Empty pending-stop list
  it("9. should handle empty pending stops array gracefully", () => {
    const result = calculateLiftPath(3, 7, "UP", []);
    assert.deepStrictEqual(result.path, [3, 7]);
    assert.strictEqual(result.totalFloorsMoved, 4);
  });

  // Scenario 10: Invalid direction
  it("10. should throw error for invalid direction", () => {
    assert.throws(() => {
      calculateLiftPath(5, 8, "SIDEWAYS");
    }, /direction must be "UP" or "DOWN"/);
  });

  // Scenario 11: Invalid floor input
  it("11. should throw error for non-integer floor input", () => {
    assert.throws(() => {
      calculateLiftPath("five", 8, "UP");
    }, /currentFloor must be a number/);

    assert.throws(() => {
      calculateLiftPath(5, 8.5, "UP");
    }, /requestedFloor must be an integer/);
  });

  // Scenario 12: Correct total distance calculation
  it("12. should calculate total distance based on consecutive floor differences", () => {
    // Current: 5, Requested: 8, Direction: DOWN, Pending: [3, 10, 1]
    // Moving DOWN: serve 3, 1 (lowest floor 1), then reverse UP: serve 8, 10
    const result = calculateLiftPath(5, 8, "DOWN", [3, 10, 1]);
    assert.deepStrictEqual(result.path, [5, 3, 1, 8, 10]);
    // 5->3 (2) + 3->1 (2) + 1->8 (7) + 8->10 (2) = 13
    assert.strictEqual(result.totalFloorsMoved, 13);
  });
});
