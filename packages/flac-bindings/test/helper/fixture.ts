type FixtureScopes =  'worker' | 'file' | 'test' | undefined

export type Fixture<
  Key extends string = string,
  RequiredContext extends Record<string, unknown> = Record<string, unknown>,
  Type = object,
  Scope extends FixtureScopes = undefined,
> = Scope extends undefined
  ? readonly [
      key: Key,
      fn: FixtureFn<RequiredContext, Type>,
    ]
  : readonly [
      key: Key,
      opts: { scope: Scope },
      fn: FixtureFn<RequiredContext, Type>,
    ]

export type FixtureFn<RequiredContext extends Record<string, unknown>, Type> = (context: RequiredContext, opts: { onCleanup: (fn: () => Promise<void>) => void }) => Type | Promise<Type>

export type FixtureKey<F extends Fixture> =
  F extends [infer Key, never] ? Key : F extends [infer Key, never, never] ? Key : never

type MakeRequiredContext<Fixtures extends Fixture[], Accum extends Record<string, unknown> = {}> =
  Fixtures extends []
    ? Accum
    : Fixtures extends [infer F, ...infer Rest]
      ? F extends Fixture
        ? Rest extends Fixture[]
          ? MakeRequiredContext<Rest, Accum & Record<F[0], Awaited<ReturnType<F[1]>>>>
          : never
        : never
      : never

export const makeFixture = <
  const Fixtures extends Fixture[] = [],
  const Scope extends FixtureScopes = undefined,
>(scopes?: Scope) => <const Key extends string, const Type>(key: Key, fn: FixtureFn<MakeRequiredContext<Fixtures>, Type>): Fixture<Key, MakeRequiredContext<Fixtures>, Type> => [key, fn]
