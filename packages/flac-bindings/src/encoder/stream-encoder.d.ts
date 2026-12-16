import { Transform } from 'node:stream'
import type { EncoderState, EnumValues } from '../api.js'
import type { BaseEncoder, EncoderOptions } from './interfaces.js'

/**
 * FLAC encoder which receives an interleaved PCM stream and transforms it into
 * a FLAC stream.
 */
export default class StreamEncoder extends Transform implements BaseEncoder {
  constructor(options?: EncoderOptions)
  readonly processedSamples: number
  getState(): EnumValues<EncoderState>
}
