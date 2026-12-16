import { DecoderBuilder } from './decoder-builder.js'
import { EnumValues, ReverseEnum } from './global.js'

/**
 * @see https://xiph.org/flac/api/group__flac__stream__decoder.html
 */
export abstract class Decoder {
  getState(): EnumValues<DecoderState>;
  getResolvedStateString(): string;
  getMd5Checking(): boolean;
  getTotalSamples(): number;
  getChannels(): number;
  getChannelAssignment(): 0 | 1 | 2 | 3;
  getBitsPerSample(): number;
  getSampleRate(): number;
  getBlocksize(): number;
  getLinkLengths(): ReadonlyArray<number | bigint>;

  finish(): DecoderBuilder | null;
  finishLink(): boolean;
  flush(): boolean;
  reset(): boolean;
  processSingle(): boolean;
  processUntilEndOfStream(): boolean;
  processUntilEndOfMetadata(): boolean;
  processUntilEndOfLink(): boolean;
  skipSingleFrame(): boolean;
  skipSingleLink(): boolean;
  seekAbsolute(position: number | bigint): boolean;
  getDecodePosition(): number | bigint | null;
  findTotalSamples(): number | bigint | null;

  finishAsync(): Promise<DecoderBuilder | null>;
  finishLinkAsync(): Promise<boolean>;
  flushAsync(): Promise<boolean>;
  processSingleAsync(): Promise<boolean>;
  processUntilEndOfStreamAsync(): Promise<boolean>;
  processUntilEndOfMetadataAsync(): Promise<boolean>;
  processUntilEndOfLinkAsync(): Promise<boolean>;
  skipSingleFrameAsync(): Promise<boolean>;
  skipSingleLinkAsync(): Promise<boolean>;
  seekAbsoluteAsync(position: number | bigint): Promise<boolean>;
  getDecodePositionAsync(): Promise<number | bigint | null>;
  findTotalSamplesAsync(): Promise<number | bigint | null>;

  static readonly State: DecoderState;
  static readonly StateString: ReverseEnum<DecoderState>;
  static readonly InitStatus: DecoderInitStatus;
  static readonly InitStatusString: ReverseEnum<DecoderInitStatus>;
  static readonly ReadStatus: DecoderReadStatus;
  static readonly ReadStatusString: ReverseEnum<DecoderReadStatus>;
  static readonly SeekStatus: DecoderSeekStatus;
  static readonly SeekStatusString: ReverseEnum<DecoderSeekStatus>;
  static readonly TellStatus: DecoderTellStatus;
  static readonly TellStatusString: ReverseEnum<DecoderTellStatus>;
  static readonly LengthStatus: DecoderLengthStatus;
  static readonly LengthStatusString: ReverseEnum<DecoderLengthStatus>;
  static readonly WriteStatus: DecoderWriteStatus;
  static readonly WriteStatusString: ReverseEnum<DecoderWriteStatus>;
  static readonly ErrorStatus: DecoderErrorStatus;
  static readonly ErrorStatusString: ReverseEnum<DecoderErrorStatus>;
}

/**
 * The decoder state.
 * @see https://xiph.org/flac/api/group__flac__stream__decoder.html#ga3adb6891c5871a87cd5bbae6c770ba2d
 */
export interface DecoderState {
  SEARCH_FOR_METADATA: 0;
  READ_METADATA: 1;
  SEARCH_FOR_FRAME_SYNC: 2;
  READ_FRAME: 3;
  END_OF_STREAM: 4;
  OGG_ERROR: 5;
  SEEK_ERROR: 6;
  ABORTED: 7;
  MEMORY_ALLOCATION_ERROR: 8;
  UNINITIALIZED: 9;
  END_OF_LINK: 10;
}

/**
 * A list of values that any of the init*() methods can return.
 * @see https://xiph.org/flac/api/group__flac__stream__decoder.html#gaaed54a24ac6310d29c5cafba79759c44
 */
export interface DecoderInitStatus {
  OK: 0;
  UNSUPPORTED_CONTAINER: 1;
  INVALID_CALLBACKS: 2;
  MEMORY_ALLOCATION_ERROR: 3;
  ERROR_OPENING_FILE: 4;
  ALREADY_INITIALIZED: 5;
}

/**
 * A list of values that can be used to return in the read callback.
 * @see https://xiph.org/flac/api/group__flac__stream__decoder.html#gad793ead451206c64a91dc0b851027b93
 */
export interface DecoderReadStatus {
  CONTINUE: 0;
  END_OF_STREAM: 1;
  ABORT: 2;
  ND_OF_LINK: 3;
}

/**
 * A list of values that can be used to return in the seek callback.
 * @see https://xiph.org/flac/api/group__flac__stream__decoder.html#gac8d269e3c7af1a5889d3bd38409ed67d
 */
export interface DecoderSeekStatus {
  OK: 0;
  ERROR: 1;
  UNSUPPORTED: 2;
}

/**
 * A list of values that can be used to return in the tell callback.
 * @see https://xiph.org/flac/api/group__flac__stream__decoder.html#ga83708207969383bd7b5c1e9148528845
 */
export interface DecoderTellStatus {
  OK: 0;
  ERROR: 1;
  UNSUPPORTED: 2;
}

/**
 * A list of values that can be used to return in the length callback.
 * @see https://xiph.org/flac/api/group__flac__stream__decoder.html#gad5860157c2bb34501b8b9370472d727a
 */
export interface DecoderLengthStatus {
  OK: 0;
  ERROR: 1;
  UNSUPPORTED: 2;
}

/**
 * A list of values that can be used to return in the write callback.
 * @see https://xiph.org/flac/api/group__flac__stream__decoder.html#ga73f67eb9e0ab57945afe038751bc62c8
 */
export interface DecoderWriteStatus {
  CONTINUE: 0;
  ABORT: 1;
}

/**
 * A list of values that can be received in the error callback.
 * @see https://xiph.org/flac/api/group__flac__stream__decoder.html#ga130e70bd9a73d3c2416247a3e5132ecf
 */
export interface DecoderErrorStatus {
  LOST_SYNC: 0;
  BAD_HEADER: 1;
  FRAME_CRC_MISMATCH: 2;
  UNPARSEABLE_STREAM: 3;
  BAD_METADATA: 4;
  OUT_OF_BOUNDS: 5;
  MISSING_FRAME: 6;
}
