import 'jest-extended'

declare module 'vitest' {
  // oxlint-disable-next-line typescript/no-empty-interface typescript/no-empty-object-type
  interface Matchers<R, T> extends jest.Matchers<R> {}
}
