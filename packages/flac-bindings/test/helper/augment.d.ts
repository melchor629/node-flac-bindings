import 'jest-extended'

declare module 'vitest' {
  interface Matchers<R, T> extends jest.Matchers<R> {}
}
