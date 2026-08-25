/**
 * Passenger Office Lift - Path Calculator
 *
 * Determines the movement path for a lift given:
 *   - current floor
 *   - requested floor
 *   - current direction (UP / DOWN)
 *   - optional pending stops
 *
 * Returns the planned stop sequence and total floors moved.
 */

const DIRECTIONS = { UP: "UP", DOWN: "DOWN" };

/**
 * Calculate the lift movement path.
 *
 * @param {number} currentFloor  - Floor the lift is currently on
 * @param {number} requestedFloor - Destination floor requested
 * @param {string} direction      - Current direction: "UP" or "DOWN"
 * @param {number[]} pendingStops - Optional array of floors the lift must also visit
 * @returns {{ path: number[], totalFloorsMoved: number }}
 */
function calculateLiftPath(currentFloor, requestedFloor, direction, pendingStops = []) {
  // --- Input validation ---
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

  const dir = String(direction).toUpperCase();
  if (dir !== DIRECTIONS.UP && dir !== DIRECTIONS.DOWN) {
    throw new Error(`Invalid input: direction must be "UP" or "DOWN", got "${direction}"`);
  }

  // Validate pending stops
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

  // --- BUG 1: Same-floor request causes unnecessary movement ---
  // Should return [currentFloor] with 0 movement, but instead always proceeds
  // to build a path even when current == requested.

  // --- BUG 2: Stops are processed in raw input order instead of sorted ---
  // The pending stops should be sorted by floor number relative to direction,
  // but here we just use them as-is from the input array.

  // --- Build the stop list ---
  const allStops = [...validStops, requestedFloor];

  // Separate stops into "ahead" and "behind" relative to current direction
  const aheadStops = [];
  const behindStops = [];

  for (const stop of allStops) {
    if (dir === DIRECTIONS.UP) {
      if (stop >= currentFloor) {
        aheadStops.push(stop);
      } else {
        behindStops.push(stop);
      }
    } else {
      if (stop <= currentFloor) {
        aheadStops.push(stop);
      } else {
        behindStops.push(stop);
      }
    }
  }

  // BUG 3: Not sorting the stops — they stay in insertion order
  // aheadStops and behindStops should be sorted, but we skip that.

  // Build the path: current floor → ahead stops → behind stops
  const path = [currentFloor, ...aheadStops, ...behindStops];

  // --- BUG 4: Total distance calculated as path length instead of floor-by-floor sum ---
  const totalFloorsMoved = path.length;

  return { path, totalFloorsMoved };
}

module.exports = { calculateLiftPath, DIRECTIONS };
