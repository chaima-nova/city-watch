declare module "bun:test" {
  export const describe: (name: string, fn: () => void) => void;
  export const test: (name: string, fn: () => void) => void;
  export function expect(value: unknown): { toBe(v: unknown): void; toEqual(v: unknown): void; not: { toEqual(v: unknown): void } };
}
