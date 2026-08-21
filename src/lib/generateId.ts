import { Model } from "mongoose";

/**
 * Generates the next sequential public-facing id for a collection, e.g.
 * "L-1042" -> "L-1043". Looks at the highest existing numeric suffix for
 * the given prefix and increments it. Falls back to `${prefix}-${start}`
 * when the collection is empty.
 */
export async function generateNextId(
  model: Model<any>,
  prefix: string,
  start: number
): Promise<string> {
  const latest = await model
    .findOne({ id: { $regex: `^${prefix}-\\d+$` } })
    .sort({ id: -1 })
    .lean();

  if (!latest) return `${prefix}-${start}`;

  const num = parseInt((latest as any).id.split("-")[1], 10);
  const next = Number.isFinite(num) ? num + 1 : start;
  return `${prefix}-${next}`;
}
