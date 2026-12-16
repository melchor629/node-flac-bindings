import { EnumValues, ReverseEnum } from './global.js'
import { DecoderState } from './decoder.js'
import { EncoderBuilder } from './encoder-builder.js'

/**
 * FLAC Encoder class. Use {@link EncoderBuilder} to construct the encoder.
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html
 */
export abstract class Encoder {
  readonly verify: boolean;
  readonly streamableSubset: boolean;
  readonly channels: number;
  readonly bitsPerSample: number;
  readonly sampleRate: number;
  readonly blocksize: number;
  readonly doMidSideStereo: boolean;
  readonly looseMidSideStereo: boolean;
  readonly maxLpcOrder: number;
  readonly qlpCoeffPrecision: number;
  readonly doQlpCoeffPrecSearch: boolean;
  readonly doEscapeCoding: boolean;
  readonly doExhaustiveModelSearch: boolean;
  readonly maxResidualPartitionOrder: number;
  readonly minResidualPartitionOrder: number;
  readonly riceParameterSearchDist: number;
  readonly limitMinBitrate: boolean;
  readonly totalSamplesEstimate: number | bigint;
  readonly numThreads: number;

  getState(): EnumValues<EncoderState>;
  getVerifyDecoderState(): EnumValues<DecoderState>;
  getResolvedStateString(): string;
  getVerifyDecoderErrorStats(): {
    absoluteSample: number | bigint;
    frameBuffer: number;
    channel: number;
    sample: number;
    expected: number;
    got: number;
  } | null;

  finish(): EncoderBuilder | null;
  process(buffers: ReadonlyArray<Buffer>, samples: number): boolean;
  processInterleaved(buffer: Buffer, samples?: number | null): boolean;

  finishAsync(): Promise<EncoderBuilder | null>;
  processAsync(buffers: ReadonlyArray<Buffer>, samples: number): Promise<boolean>;
  processInterleavedAsync(buffer: Buffer, samples?: number | null): Promise<boolean>;

  static readonly State: EncoderState;
  static readonly StateString: ReverseEnum<EncoderState>;
  static readonly InitStatus: EncoderInitStatus;
  static readonly InitStatusString: ReverseEnum<EncoderInitStatus>;
  static readonly ReadStatus: EncoderReadStatus;
  static readonly ReadStatusString: ReverseEnum<EncoderReadStatus>;
  static readonly WriteStatus: EncoderWriteStatus;
  static readonly WriteStatusString: ReverseEnum<EncoderWriteStatus>;
  static readonly SeekStatus: EncoderSeekStatus;
  static readonly SeekStatusString: ReverseEnum<EncoderSeekStatus>;
  static readonly TellStatus: EncoderTellStatus;
  static readonly TellStatusString: ReverseEnum<EncoderTellStatus>;
}

/**
 * Encoder state.
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html#gac5e9db4fc32ca2fa74abd9c8a87c02a5
 */
export interface EncoderState {
  OK: 0;
  UNINITIALIZED: 1;
  OGG_ERROR: 2;
  VERIFY_DECODER_ERROR: 3;
  VERIFY_MISMATCH_IN_AUDIO_DATA: 4;
  CLIENT_ERROR: 5;
  IO_ERROR: 6;
  FRAMING_ERROR: 7;
  MEMORY_ALLOCATION_ERROR: 8;
}

/**
 * List of values that a init call can return.
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html#ga3bb869620af2b188d77982a5c30b047d
 */
export interface EncoderInitStatus {
  OK: 0;
  ENCODER_ERROR: 1;
  UNSUPPORTED_CONTAINER: 2;
  INVALID_CALLBACKS: 3;
  INVALID_NUMBER_OF_CHANNELS: 4;
  INVALID_BITS_PER_SAMPLE: 5;
  INVALID_SAMPLE_RATE: 6;
  INVALID_BLOCK_SIZE: 7;
  INVALID_MAX_LPC_ORDER: 8;
  INVALID_QLP_COEFF_PRECISION: 9;
  BLOCK_SIZE_TOO_SMALL_FOR_LPC_ORDER: 10;
  NOT_STREAMABLE: 11;
  INVALID_METADATA: 12;
  ALREADY_INITIALIZED: 13;
}

/**
 * List of values which can be used to return the status of a read.
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html#ga2e81f007fb0a7414c0bbb453f37ea37f
 */
export interface EncoderReadStatus {
  CONTINUE: 0;
  END_OF_STREAM: 1;
  ABORT: 2;
  UNSUPPORTED: 3;
}

/**
 * List of values which can be used to return the status of a write.
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html#ga3737471fd49730bb8cf9b182bdeda05e
 */
export interface EncoderWriteStatus {
  OK: 0,
  FATAL_ERROR: 1,
}

/**
 * List of values which can be used to return the status of a seek.
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html#ga6d5be3489f45fcf0c252022c65d87aca
 */
export interface EncoderSeekStatus {
  CONTINUE: 0;
  ERROR: 1;
  UNSUPPORTED: 2;
}

/**
 * List of values which can be used to return the status of a tell.
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html#gab628f63181250eb977a28bf12b7dd9ff
 */
export interface EncoderTellStatus {
  CONTINUE: 0;
  ERROR: 1;
  UNSUPPORTED: 2;
}
