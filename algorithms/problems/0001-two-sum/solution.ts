export class NoPairError extends Error {
  readonly target: number;

  constructor(target: number) {
    super(`No two values add up to ${target}`);
    this.name = "NoPairError";
    this.target = target;
  }
}

export function twoSum(nums: readonly number[], target: number): [number, number] {
  const seen = new Map<number, number>();

  for (let index = 0; index < nums.length; index += 1) {
    const value = nums[index]!;
    const complementIndex = seen.get(target - value);
    if (complementIndex !== undefined) {
      return [complementIndex, index];
    }
    seen.set(value, index);
  }

  throw new NoPairError(target);
}
