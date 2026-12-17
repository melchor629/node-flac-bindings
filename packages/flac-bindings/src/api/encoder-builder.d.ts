import {
  Encoder,
  EncoderReadStatus,
  EncoderSeekStatus,
  EncoderState,
  EncoderTellStatus,
  EncoderWriteStatus,
} from './encoder.js'
import { EnumValues, PerhapsAsync } from './global.js'
import { AnyMetadata } from './metadata.js'

/**
 * Constructs the FLAC Encoder class.
 *
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html
 */
export class EncoderBuilder {
  /**
   * Gets the state of the encoder.
   */
  getState(): EnumValues<EncoderState>
  getVerify(): boolean
  getStreamableSubset(): boolean
  getChannels(): number
  getBitsPerSample(): number
  getSampleRate(): number
  getBlocksize(): number
  getDoMidSideStereo(): boolean
  getLooseMidSideStereo(): boolean
  getMaxLpcOrder(): number
  getQlpCoeffPrecision(): number
  getDoQlpCoeffPrecSearch(): boolean
  getDoEscapeCoding(): boolean
  getDoExhaustiveModelSearch(): boolean
  getMaxResidualPartitionOrder(): number
  getMinResidualPartitionOrder(): number
  getRiceParameterSearchDist(): number
  getLimitMinBitrate(): boolean
  getTotalSamplesEstimate(): number | bigint
  getNumThreads(): number

  setOggSerialNumber(value: number): EncoderBuilder
  setCompressionLevel(value: number): EncoderBuilder
  setMetadata(metadata: AnyMetadata[]): EncoderBuilder
  setApodization(apodization: string): EncoderBuilder
  setVerify(value: boolean): EncoderBuilder
  setStreamableSubset(value: boolean): EncoderBuilder
  setChannels(value: number): EncoderBuilder
  setBitsPerSample(value: number): EncoderBuilder
  setSampleRate(value: number): EncoderBuilder
  setBlocksize(value: number): EncoderBuilder
  setDoMidSideStereo(value: boolean): EncoderBuilder
  setLooseMidSideStereo(value: boolean): EncoderBuilder
  setMaxLpcOrder(value: number): EncoderBuilder
  setQlpCoeffPrecision(value: number): EncoderBuilder
  setDoQlpCoeffPrecSearch(value: boolean): EncoderBuilder
  setDoEscapeCoding(value: boolean): EncoderBuilder
  setDoExhaustiveModelSearch(value: boolean): EncoderBuilder
  setMaxResidualPartitionOrder(value: number): EncoderBuilder
  setMinResidualPartitionOrder(value: number): EncoderBuilder
  setRiceParameterSearchDist(value: number): EncoderBuilder
  setLimitMinBitrate(value: boolean): EncoderBuilder
  setTotalSamplesEstimate(value: number | bigint): EncoderBuilder
  setNumThreads(threads: number): EncoderBuilder

  /**
   * Builds a {@link Encoder} to write into a stream. The encoder can only use **synchronous**
   * methods.
   *
   * @param writeCbk Write callback (mandatory)
   * @param seekCbk Seek callback
   * @param tellCbk Tell callback
   * @param metadataCbk Metadata callback
   */
  buildWithStream(
    writeCbk: EncoderWriteCallback,
    seekCbk?: EncoderSeekCallback | null,
    tellCbk?: EncoderTellCallback | null,
    metadataCbk?: EncoderMetadataCallback | null,
  ): Encoder
  /**
   * Builds a {@link Encoder} to write into an ogg stream. The encoder can only use **synchronous**
   * methods.
   *
   * @param readCbk Read callback (recommended)
   * @param writeCbk Write callback (mandatory)
   * @param seekCbk Seek callback
   * @param tellCbk Tell callback
   * @param metadataCbk Metadata callback
   */
  buildWithOggStream(
    readCbk: EncoderReadCallback | null,
    writeCbk: EncoderWriteCallback,
    seekCbk?: EncoderSeekCallback | null,
    tellCbk?: EncoderTellCallback | null,
    metadataCbk?: EncoderMetadataCallback | null,
  ): Encoder
  /**
   * Builds a {@link Encoder} to write into a `.flac` file in the file system. The encoder can only
   * use **synchronous** methods. Can overwrite existing files.
   *
   * @param file Path in the file system where the output is going to be stored
   * @param progressCbk Progress callback
   */
  buildWithFile(file: string, progressCbk?: EncoderProgressCallback | null): Encoder
  /**
   * Builds a {@link Encoder} to write into an `.ogg` file in the file system. The encoder can only
   * use **synchronous** methods. Can overwrite existing files.
   *
   * @param file Path in the file system where the output is going to be stored
   * @param progressCbk Progress callback
   */
  buildWithOggFile(file: string, progressCbk?: EncoderProgressCallback | null): Encoder

  /**
   * Builds a {@link Encoder} to write into a stream. The encoder can only use **asynchronous**
   * methods.
   *
   * @param writeCbk Write callback (mandatory)
   * @param seekCbk Seek callback
   * @param tellCbk Tell callback
   * @param metadataCbk Metadata callback
   */
  buildWithStreamAsync(
    writeCbk: EncoderWriteCallbackAsync,
    seekCbk?: EncoderSeekCallbackAsync,
    tellCbk?: EncoderTellCallbackAsync,
    metadataCbk?: EncoderMetadataCallbackAsync | null,
  ): Promise<Encoder>
  /**
   * Builds a {@link Encoder} to write into an ogg stream. The encoder can only use **asynchronous**
   * methods.
   *
   * @param readCbk Read callback (recommended)
   * @param writeCbk Write callback (mandatory)
   * @param seekCbk Seek callback
   * @param tellCbk Tell callback
   * @param metadataCbk Metadata callback
   */
  buildWithOggStreamAsync(
    readCbk: EncoderReadCallbackAsync | null,
    writeCbk: EncoderWriteCallbackAsync,
    seekCbk: EncoderSeekCallbackAsync | null | undefined,
    tellCbk: EncoderTellCallbackAsync | null | undefined,
    metadataCbk: EncoderMetadataCallbackAsync | null | undefined,
  ): Promise<Encoder>
  /**
   * Builds a {@link Encoder} to write into a `.flac` file in the file system. The encoder can only
   * use **asynchronous** methods. Can overwrite existing files.
   *
   * @param file Path in the file system where the output is going to be stored
   * @param progressCbk Progress callback
   */
  buildWithFileAsync(
    file: string,
    progressCbk: EncoderProgressCallbackAsync | null | undefined,
  ): Promise<Encoder>
  /**
   * Builds a {@link Encoder} to write into an `.ogg` file in the file system. The encoder can only
   * use **asynchronous** methods. Can overwrite existing files.
   *
   * @param file Path in the file system where the output is going to be stored
   * @param progressCbk Progress callback
   */
  buildWithOggFileAsync(
    file: string,
    progressCbk: EncoderProgressCallbackAsync | null | undefined,
  ): Promise<Encoder>
}

export type ReadCallbackReturnType = Readonly<{
  bytes: number
  returnValue: EnumValues<EncoderReadStatus>
}>

/**
 * Called when the encoder needs to read from the stream. The number of bytes matches the size of
 * the buffer. The callback should try to fill the buffer.
 *
 * @returns The number of bytes read and the {@link EncoderReadStatus}.
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html#ga97d25c75f49897422d93a9d8405043cd
 */
export type EncoderReadCallback = (buffer: Buffer) => ReadCallbackReturnType
/**
 * Called when the encoder needs to read from the stream. The number of bytes matches the size of
 * the buffer. The callback should try to fill the buffer.
 *
 * @returns The number of bytes read and the {@link EncoderReadStatus}.
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html#ga97d25c75f49897422d93a9d8405043cd
 */
export type EncoderReadCallbackAsync = (buffer: Buffer) => PerhapsAsync<ReadCallbackReturnType>

export type EncoderWriteCallbackReturnType = EnumValues<EncoderWriteStatus>
/**
 * Called when encoder needs to write to the stream. The number of bytes matches the size of the
 * buffer.
 *
 * > **Note**: The buffer is valid only inside the callback. If you need to use it outside the
 * > callback, use `Buffer.from(buffer)` to make a copy of it.
 *
 * @returns The {@link EncoderWriteStatus}.
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html#gabf2f9bb39c806111c83dd16936ff6d09
 */
export type EncoderWriteCallback = (
  buffer: Buffer,
  samples: number,
  frame: number,
) => EncoderWriteCallbackReturnType
/**
 * Called when encoder needs to write to the stream. The number of bytes matches the size of the
 * buffer.
 *
 * > **Note**: The buffer is valid only inside the callback. If you need to use it outside the
 * > callback, use `Buffer.from(buffer)` to make a copy of it.
 *
 * @returns The {@link EncoderWriteStatus}.
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html#gabf2f9bb39c806111c83dd16936ff6d09
 */
export type EncoderWriteCallbackAsync = (
  buffer: Buffer,
  samples: number,
  frame: number,
) => PerhapsAsync<EncoderWriteCallbackReturnType>

export type EncoderSeekCallbackReturnType = EnumValues<EncoderSeekStatus>
/**
 * Called when the encoder needs to seek to another position in the stream.
 *
 * > **Note**: the offset can be a `bigint` if the number cannot be stored in a `number`.
 *
 * @returns The {@link EncoderSeekStatus}.
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html#ga3005a69a7883da53262ec8a124d48c9e
 */
export type EncoderSeekCallback = (offset: number | bigint) => EncoderSeekCallbackReturnType
/**
 * Called when the encoder needs to seek to another position in the stream.
 *
 * > **Note**: the offset can be a `bigint` if the number cannot be stored in a `number`.
 *
 * @returns The {@link EncoderSeekStatus}.
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html#ga3005a69a7883da53262ec8a124d48c9e
 */
export type EncoderSeekCallbackAsync = (
  offset: number | bigint,
) => PerhapsAsync<EncoderSeekCallbackReturnType>

export type EncoderTellCallbackReturnType = {
  offset: number | bigint
  returnValue: EnumValues<EncoderTellStatus>
}
/**
 * Called when the encoder wants to know in which position is the stream.
 *
 * > **Note**: the offset can be a `bigint` if the number cannot be stored in a `number`.
 *
 * @returns The position in the stream and the {@link EncoderTellStatus}.
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html#ga4cab0b7556d8509a9f74693804c8c86e
 */
export type EncoderTellCallback = () => EncoderTellCallbackReturnType
/**
 * Called when the encoder wants to know in which position is the stream.
 *
 * > **Note**: the offset can be a `bigint` if the number cannot be stored in a `number`.
 *
 * @returns The position in the stream and the {@link EncoderTellStatus}.
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html#ga4cab0b7556d8509a9f74693804c8c86e
 */
export type EncoderTellCallbackAsync = () => PerhapsAsync<EncoderTellCallbackReturnType>

/**
 * Called when the encoder wrote the `STREAMINFO` block into the stream.
 *
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html#ga87778e16cdd0834a301ee8d8258cf946
 */
export type EncoderMetadataCallback = (metadata: AnyMetadata) => void
/**
 * Called when the encoder wrote the `STREAMINFO` block into the stream.
 *
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html#ga87778e16cdd0834a301ee8d8258cf946
 */
export type EncoderMetadataCallbackAsync = (metadata: AnyMetadata) => PerhapsAsync<void>

/**
 * Called when the encoder has finished to write a frame.
 *
 * > **Note**: some of the numbers will be `bigint` if the value cannot be stored in a `number`.
 *
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html#gac65f8ae0583b665933744b60fd5ba0d9
 */
export type EncoderProgressCallback = (
  bytesWritten: number | bigint,
  samplesWritten: number | bigint,
  framesWritten: number,
  totalFramesEstimate: number,
) => void
/**
 * Called when the encoder has finished to write a frame.
 *
 * > **Note**: some of the numbers will be `bigint` if the value cannot be stored in a `number`.
 *
 * @see https://xiph.org/flac/api/group__flac__stream__encoder.html#gac65f8ae0583b665933744b60fd5ba0d9
 */
export type EncoderProgressCallbackAsync = (
  bytesWritten: number | bigint,
  samplesWritten: number | bigint,
  framesWritten: number,
  totalFramesEstimate: number,
) => PerhapsAsync<void>
