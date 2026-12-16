export * from './api/decoder-builder.js'
export * from './api/decoder.js'
export * from './api/encoder-builder.js'
export * from './api/encoder.js'
export * as fns from './api/fns.js'
export * as format from './api/format.js'
export * as metadata from './api/metadata.js'
export * as metadata0 from './api/metadata0.js'
export * from './api/metadata1.js'
export * from './api/metadata2.js'

export { EnumValues } from './api/global.js'

/**
 * @internal for testing purposes
 */
export function _testAsync(
  mode: 'reject' | 'exception' | 'resolve',
  progress: (char: string) => unknown,
): Promise<true>;

/**
 * @internal for testing purposes
 */
export function _coverageFlush(): void;

/**
 * The N-API version used to build the native module. This is useful for debugging purposes.
 */
export const napiVersion: number;
