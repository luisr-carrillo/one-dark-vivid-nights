/** Local imports used by the TypeScript syntax fixture. */
export class UserAlias {}

/** A no-op class decorator that works with the fixture's decorator syntax. */
export function Decorator(
  _options: Record<string, unknown>,
): (target: Function) => void {
  return () => undefined;
}

export type ReadonlyRecord<TKey extends PropertyKey, TValue> = Readonly<
  Record<TKey, TValue>
>;
