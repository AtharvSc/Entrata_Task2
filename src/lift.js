/**
 * Passenger Office Lift - Path Calculator
 *
 * Determines the optimal movement path for a lift given:
 *   - current floor
 *   - requested floor
 *   - current direction (UP / DOWN)
 *   - optional pending stops
 *
 * Uses the LOOK (elevator) scheduling algorithm:
 *   1. Serves all stops in the current movement direction in order (ascending for UP, descending for DOWN).
 *   2. Reverses direction when no further stops exist in current direction.
 *   3. Serves remaining stops in the opposite direction (descending for DOWN, ascending for UP).
 *
 * Returns structured output with planned stop sequence and total floors moved.
 */

const DIRECTIONS = { UP: "UP", DOWN: "DOWN" };

/**
 * Calculate the lift movement path.
 *
 * @param {number} currentFloor   - Floor the lift is currently on
 * @param {number} requestedFloor - Destination floor requested
 * @param {string} direction      - Current direction: "UP" or "DOWN"
 * @param {number[]} pendingStops - Optional array of floors the lift must also visit
 * @returns {{ path: number[], totalFloorsMoved: number }}
 */
function calculateLiftPath(currentFloor, requestedFloor, direction, pendingStops = []) {
  // --- Step 1: Input Validation ---
  if (currentFloor === undefined || currentFloor === null || isNaN(Number(currentFloor))) {
    throw new Error("Invalid input: currentFloor must be a number");
  }
  if (requestedFloor === undefined || requestedFloor === null || isNaN(Number(requestedFloor))) {
    throw new Error("Invalid input: requestedFloor must be a number");
  }

  currentFloor = Number(currentFloor);
  requestedFloor = Number(requestedFloor);

  if (!Number.isInteger(currentFloor)) {
    throw new Error("Invalid input: currentFloor must be an integer");
  }
  if (!Number.isInteger(requestedFloor)) {
    throw new Error("Invalid input: requestedFloor must be an integer");
  }

  if (typeof direction !== "string") {
    throw new Error(`Invalid input: direction must be "UP" or "DOWN", got "${direction}"`);
  }
  const dir = direction.toUpperCase();
  if (dir !== DIRECTIONS.UP && dir !== DIRECTIONS.DOWN) {
    throw new Error(`Invalid input: direction must be "UP" or "DOWN", got "${direction}"`);
  }

  if (!Array.isArray(pendingStops)) {
    throw new Error("Invalid input: pendingStops must be an array");
  }
  const validStops = [];
  for (const stop of pendingStops) {
    const n = Number(stop);
    if (isNaN(n) || !Number.isInteger(n)) {
      throw new Error(`Invalid input: pending stop "${stop}" is not a valid integer`);
    }
    validStops.push(n);
  }

  // --- Step 2: Same-Floor & Stop Normalization ---
  // Combine pending stops with requested floor
  const allRequestedStops = [...validStops, requestedFloor];

  // Remove duplicates and exclude current floor (since lift starts at currentFloor)
  const targetFloors = Array.from(
    new Set(allRequestedStops.filter((floor) => floor !== currentFloor))
  );

  // If no other floors to visit, lift remains at currentFloor
  if (targetFloors.length === 0) {
    return {
      path: [currentFloor],
      totalFloorsMoved: 0,
    };
  }

  // --- Step 3 & 4: Separate and Sort Stops by Direction (LOOK Algorithm) ---
  let inDirectionStops = [];
  let oppositeDirectionStops = [];

  if (dir === DIRECTIONS.UP) {
    // Current direction UP:
    //  - In-direction stops are floors > currentFloor (visited lowest to highest)
    //  - Opposite-direction stops are floors < currentFloor (visited highest to lowest after turn)
    inDirectionStops = targetFloors
      .filter((f) => f > currentFloor)
      .sort((a, b) => a - b);
    oppositeDirectionStops = targetFloors
      .filter((f) => f < currentFloor)
      .sort((a, b) => b - a);
  } else {
    // Current direction DOWN:
    //  - In-direction stops are floors < currentFloor (visited highest to lowest)
    //  - Opposite-direction stops are floors > currentFloor (visited lowest to highest after turn)
    inDirectionStops = targetFloors
      .filter((f) => f < currentFloor)
      .sort((a, b) => b - a);
    oppositeDirectionStops = targetFloors
      .filter((f) => f > currentFloor)
      .sort((a, b) => a - b);
  }

  // --- Step 5: Construct Planned Movement Sequence ---
  const path = [currentFloor, ...inDirectionStops, ...oppositeDirectionStops];

  // --- Step 6: Calculate Total Distance Moved ---
  let totalFloorsMoved = 0;
  for (let i = 1; i < path.length; i++) {
    totalFloorsMoved += Math.abs(path[i] - path[i - 1]);
  }

  return {
    path,
    totalFloorsMoved,
  };
}

module.exports = { calculateLiftPath, DIRECTIONS };

