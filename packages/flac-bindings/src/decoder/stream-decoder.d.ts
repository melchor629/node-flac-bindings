import { Transform } from 'node:stream'
import type { BaseDecoder, DecoderOptions, DecoderPosition } from './interfaces.js'

/**
 * FLAC decoder which transforms a stream of FLAC (or Ogg/FLAC) into a interleaved raw PCM stream.
 *
 * @fires metadata When a metadata block is received, the event will be fired
 * @fires format When the decoder knows the exact format of the flac
 * @fires flac-error When there is an error on the decoding
 * @fires end-link When chained decoding is enabled and a link finishes
 */
export default class StreamDecoder extends Transform implements BaseDecoder {
  constructor(props?: DecoderOptions)
  readonly processedSamples: number
  getTotalSamples(): number
  getChannels(): number
  getChannelAssignment(): 0 | 1 | 2 | 3
  getBitsPerSample(): number
  getOutputBitsPerSample(): number
  getSampleRate(): number
  getProgress(): DecoderPosition | undefined
}
