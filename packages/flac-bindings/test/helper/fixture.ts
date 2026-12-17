type FixtureScopes = 'worker' | 'file' | 'test'

export type Fixture<
  Key extends string = string,
  RequiredContext extends object = object,
  Type = unknown,
  Scope extends FixtureScopes = FixtureScopes,
> = readonly [key: Key, opts: { scope: Scope }, fn: FixtureFn<RequiredContext, Type>]

export type FixtureFn<RequiredContext extends object, Type> = (
  context: RequiredContext,
  opts: { onCleanup: (fn: () => Promise<void>) => void },
) => Type | Promise<Type>

type MakeRequiredContext<
  Fixtures extends Fixture[],
  // oxlint-disable-next-line typescript/no-empty-object-type
  Accum extends object = {},
> = Fixtures extends []
  ? Accum
  : Fixtures extends [infer F, ...infer Rest]
    ? F extends Fixture
      ? Rest extends Fixture[]
        ? MakeRequiredContext<Rest, Accum & Record<F[0], Awaited<ReturnType<F[2]>>>>
        : never
      : never
    : never

export const makeFixture =
  <const Fixtures extends Fixture[] = [], const Scope extends FixtureScopes = 'test'>(
    scope?: Scope,
  ) =>
  <const Key extends string, const Type>(
    key: Key,
    fn: FixtureFn<MakeRequiredContext<Fixtures>, Type>,
  ): Fixture<Key, MakeRequiredContext<Fixtures>, Type, Scope> =>
    Object.freeze([
      key,
      { scope: scope ?? 'test' } as Fixture<Key, MakeRequiredContext<Fixtures>, Type, Scope>[1],
      fn,
    ])
