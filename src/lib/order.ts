// Creates a readable order reference like SR-20261220-4821.
export function makeOrderNumber(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `SR-${y}${m}${d}-${suffix}`;
}
