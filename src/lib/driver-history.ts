/** Shared boundary for ride history used by the driver's call list. */
export function driverHistoryStart(now: number = Date.now()): string {
  return new Date(now - 180 * 86_400_000).toISOString();
}