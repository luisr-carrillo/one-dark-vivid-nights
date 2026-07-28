export interface Leaf {
  path: string;
  value: unknown;
}

/** Lists every leaf value in a nested object with its dot-separated path. */
export function collectLeaves(value: unknown, prefix = ''): Leaf[] {
  if (value === null || typeof value !== 'object') {
    return [{ path: prefix, value }];
  }
  return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
    collectLeaves(child, prefix === '' ? key : `${prefix}.${key}`),
  );
}
