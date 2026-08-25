/**
 * Command-line interface for Passenger Office Lift.
 *
 * Usage:
 *   node cli.js --current <floor> --requested <floor> --direction <UP|DOWN> [--pending <f1,f2,...>]
 */

const { calculateLiftPath } = require("./src/lift");

function parseArgs(args) {
  const options = {
    current: null,
    requested: null,
    direction: "UP",
    pending: [],
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--current" && i + 1 < args.length) {
      options.current = parseInt(args[++i], 10);
    } else if (arg === "--requested" && i + 1 < args.length) {
      options.requested = parseInt(args[++i], 10);
    } else if (arg === "--direction" && i + 1 < args.length) {
      options.direction = args[++i];
    } else if (arg === "--pending" && i + 1 < args.length) {
      const val = args[++i];
      if (val.trim()) {
        options.pending = val.split(",").map((s) => parseInt(s.trim(), 10));
      }
    }
  }

  return options;
}

function main() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
    console.log(`
Passenger Office Lift CLI

Usage:
  node cli.js --current <floor> --requested <floor> --direction <UP|DOWN> [--pending <f1,f2,...>]

Options:
  --current    Current floor of the lift (required)
  --requested  Requested floor by passenger (required)
  --direction  Current movement direction: UP or DOWN (default: UP)
  --pending    Comma-separated list of pending stop floors (optional)

Examples:
  node cli.js --current 5 --requested 2 --direction UP --pending 7,6,3
  node cli.js --current 5 --requested 5 --direction UP
`);
    process.exit(0);
  }

  const { current, requested, direction, pending } = parseArgs(args);

  try {
    const result = calculateLiftPath(current, requested, direction, pending);

    console.log("\n========================================");
    console.log("PASSENGER OFFICE LIFT PATH CALCULATOR");
    console.log("========================================");
    console.log(`Current floor:    ${current}`);
    console.log(`Requested floor:  ${requested}`);
    console.log(`Lift direction:   ${direction}`);
    console.log(`Pending stops:    [${pending.join(", ")}]`);
    console.log("----------------------------------------");
    console.log(`Planned stops:    [${result.path.join(" -> ")}]`);
    console.log(`Total movement:   ${result.totalFloorsMoved} floor(s)`);
    console.log("========================================\n");
  } catch (err) {
    console.error(`\nError: ${err.message}\n`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}
