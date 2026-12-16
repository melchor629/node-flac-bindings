export interface ZipAudioOptions {
  /** The number of samples in the buffers. */
  samples: number | bigint;
  /** An array of buffers (its length determines the number of channels) */
  buffers: Buffer[];
  /** The input bytes per sample (by default 4) */
  inBps?: 1 | 2 | 3 | 4;
  /** The output bytes per sample (by default 4) */
  outBps?: 1 | 2 | 3 | 4;
}

/**
 * Zips non-interleaved PCM audio (one buffer per channel) into an interleaved PCM audio
 * (one buffer for all channels), and optionally converting from one sample format to
 * another. The `samples` option must be defined in order to determine how many of
 * them there are. The channels is determined by the number of buffers inside `buffers`.
 * @param opts The parameters to the function.
 * @see ZipAudioOptions The options interface.
 * @returns An interleaved PCM audio buffer.
 */
export function zipAudio(opts: ZipAudioOptions): Buffer;

export interface UnzipAudioOptions {
  /** The interleaved PCM buffer */
  buffer: Buffer;
  /** The number of channels that has the interleaved audio */
  channels?: number | bigint;
  /**
   * The number of samples in the buffers (by default buffer.byteLength / inBps` /
   * `channels`).
   */
  samples?: number | bigint;
  /** The input bytes per sample (by default 4) */
  inBps?: 1 | 2 | 3 | 4;
  /** The output bytes per sample (by default 4) */
  outBps?: 1 | 2 | 3 | 4;
}

/**
 * Unzips interleaved PCM audio into a non interleaved array of PCM audio (one buffer
 * per channel), and optionally converting from one sample format to another.
 * @param opts The parameters to the function
 * @see UnzipAudioOptions The options interface.
 * @returns A non interleaved array of PCM audio buffers.
 */
export function unzipAudio(opts: UnzipAudioOptions): Buffer[];

export interface ConvertSampleFormatOptions {
  /** The buffer to convert from one sample format to another */
  buffer: Buffer;
  /**
   * The number of samples in the buffers (by default buffer.byteLength / inBps`). If
   * input buffer is interleaved, count the channels as samples.
   */
  samples?: number | bigint;
  /** The input bytes per sample (by default 4) */
  inBps?: 1 | 2 | 3 | 4 | 1n | 2n | 3n | 4n;
  /** The output bytes per sample (by default 4) */
  outBps?: 1 | 2 | 3 | 4 | 1n | 2n | 3n | 4n;
}

/**
 * Converts some PCM audio from one sample format to another. The number of samples is
 * determined by `buffer.byteLength / inBps` if `samples` is not defined.
 */
export function convertSampleFormat(opts: ConvertSampleFormatOptions): Buffer;
