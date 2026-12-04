// Bitcoin Price Call: One Number, One Case
// Writes one BTC/USD forecast for 21:00 WIB (14:00 UTC) on 5 December 2026
// to /output/entry.txt. The sandbox has no network, so the call and its
// reasoning are fixed at build time from the market as of 4 Dec 2026 03:00 UTC:
// BTC had just flushed from ~$59,600 to ~$50,730 on US quantum-encryption
// warnings and $2.6B of liquidations, and was trading near $52,100.
import { mkdirSync, writeFileSync } from "node:fs";

// The forecast, derived in-session: 38.2% retracement of the $8,870 flush
// ($59,600 -> $50,730) is $50,730 + 0.382 * $8,870 = $54,118, rounded to $54,100.
const FORECAST =
  "BTC $54,100 at 21:00 WIB (14:00 UTC), 5 Dec 2026. " +
  "The quantum-warning flush cut $59,600 to $50,730 on $2.6B liquidations; " +
  "a 38.2% retracement of that $8,870 drop is $54,100, with $52,000 holding as support. " +
  "Call dies if $50,700 breaks and liquidations resume.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
console.log(`Wrote ${FORECAST.length} characters to /output/entry.txt`);
