import {
  Decoder,
  DecoderErrorStatus,
  DecoderLengthStatus,
  DecoderReadStatus,
  DecoderSeekStatus,
  DecoderState,
  DecoderTellStatus,
  DecoderWriteStatus,
} from './decoder.js'
import { Frame } from './frame.js'
import { EnumValues, PerhapsAsync } from './global.js'
import { AnyMetadata, MetadataTypes } from './metadata.js'

/**
 * Constructs the FLAC Decoder class.
 *
 * @see https://xiph.org/flac/api/group__flac__stream__decoder.html
 */
export class DecoderBuilder {
  /**
   * Gets the state of the decoder.
   */
  getState(): EnumValues<DecoderState>
  getMd5Checking(): boolean
  getDecodeChainedStream(): boolean

  setOggSerialNumber(value: number): DecoderBuilder
  setMd5Checking(value: boolean): DecoderBuilder
  setMetadataRespond(type: MetadataTypes): DecoderBuilder
  setMetadataRespondApplication(applicationId: Buffer): DecoderBuilder
  setMetadataRespondAll(): DecoderBuilder
  setMetadataIgnore(type: MetadataTypes): DecoderBuilder
  setMetadataIgnoreApplication(applicationId: Buffer): DecoderBuilder
  setMetadataIgnoreAll(): DecoderBuilder
  setDecodeChainedStream(value: boolean): DecoderBuilder

  /**
   * Builds a {@link Decoder} using a stream input. The decoder can only use **synchronous**
   * methods.
   *
   * @param readCallback Read callback (mandatory)
   * @param seekCallback Seek callback
   * @param tellCallback Tell callback
   * @param lengthCallback Length callback
   * @param eofCallback End Of File callback
   * @param writeCallback Write callback (mandatory)
   * @param metadataCallback Metadata callback
   * @param errorCallback Decoder error callback
   */
  buildWithStream(
    readCallback: DecoderReadCallback,
    seekCallback: DecoderSeekCallback | null,
    tellCallback: DecoderTellCallback | null,
    lengthCallback: DecoderLengthCallback | null,
    eofCallback: DecoderEOFCallback | null,
    writeCallback: DecoderWriteCallback,
    metadataCallback: DecoderMetadataCallback | null,
    errorCallback: DecoderErrorCallback,
  ): Decoder
  /**
   * Builds a {@link Decoder} using an Ogg stream input. The decoder can only use **synchronous**
   * methods.
   *
   * @param readCallback Read callback (mandatory)
   * @param seekCallback Seek callback
   * @param tellCallback Tell callback
   * @param lengthCallback Length callback
   * @param eofCallback End Of File callback
   * @param writeCallback Write callback (mandatory)
   * @param metadataCallback Metadata callback
   * @param errorCallback Decoder error callback (mndatory)
   */
  buildWithOggStream(
    readCallback: DecoderReadCallback,
    seekCallback: DecoderSeekCallback | null,
    tellCallback: DecoderTellCallback | null,
    lengthCallback: DecoderLengthCallback | null,
    eofCallback: DecoderEOFCallback | null,
    writeCallback: DecoderWriteCallback,
    metadataCallback: DecoderMetadataCallback | null,
    errorCallback: DecoderErrorCallback,
  ): Decoder
  /**
   * Builds a {@link Decoder} using a `.flac` file from the file system. The decoder can only use
   * **synchronous** methods.
   *
   * @param path Path to the file in the file system
   * @param writeCallback Write callback (mandatory)
   * @param metadataCallback Metadata callback
   * @param errorCallback Decoder error callback (mandatory)
   */
  buildWithFile(
    path: string,
    writeCallback: DecoderWriteCallback,
    metadataCallback: DecoderMetadataCallback | null,
    errorCallback: DecoderErrorCallback,
  ): Decoder
  /**
   * Builds a {@link Decoder} using an `.ogg` file containing FLAC from the file system. The decoder
   * can only use **synchronous** methods.
   *
   * @param path Path to the file in the file system
   * @param writeCallback Write callback (mandatory)
   * @param metadataCallback Metadata callback
   * @param errorCallback Decoder error callback (mandatory)
   */
  buildWithOggFile(
    path: string,
    writeCallback: DecoderWriteCallback,
    metadataCallback: DecoderMetadataCallback | null,
    errorCallback: DecoderErrorCallback,
  ): Decoder

  /**
   * Builds a {@link Decoder} using a stream input. The decoder can only use **asynchronous**
   * methods.
   *
   * @param readCallback Read callback (mandatory)
   * @param seekCallback Seek callback
   * @param tellCallback Tell callback
   * @param lengthCallback Length callback
   * @param eofCallback End Of File callback
   * @param writeCallback Write callback (mandatory)
   * @param metadataCallback Metadata callback
   * @param errorCallback Decoder error callback
   */
  buildWithStreamAsync(
    readCallback: DecoderReadCallbackAsync,
    seekCallback: DecoderSeekCallbackAsync | null,
    tellCallback: DecoderTellCallbackAsync | null,
    lengthCallback: DecoderLengthCallbackAsync | null,
    eofCallback: DecoderEOFCallbackAsync | null,
    writeCallback: DecoderWriteCallbackAsync,
    metadataCallback: DecoderMetadataCallbackAsync | null,
    errorCallback: DecoderErrorCallbackAsync,
  ): Promise<Decoder>
  /**
   * Builds a {@link Decoder} using an Ogg stream input. The decoder can only use **asynchronous**
   * methods.
   *
   * @param readCallback Read callback (mandatory)
   * @param seekCallback Seek callback
   * @param tellCallback Tell callback
   * @param lengthCallback Length callback
   * @param eofCallback End Of File callback
   * @param writeCallback Write callback (mandatory)
   * @param metadataCallback Metadata callback
   * @param errorCallback Decoder error callback (mndatory)
   */
  buildWithOggStreamAsync(
    readCallback: DecoderReadCallbackAsync,
    seekCallback: DecoderSeekCallbackAsync | null,
    tellCallback: DecoderTellCallbackAsync | null,
    lengthCallback: DecoderLengthCallbackAsync | null,
    eofCallback: DecoderEOFCallbackAsync | null,
    writeCallback: DecoderWriteCallbackAsync,
    metadataCallback: DecoderMetadataCallbackAsync | null,
    errorCallback: DecoderErrorCallbackAsync,
  ): Promise<Decoder>
  /**
   * Builds a {@link Decoder} using a `.flac` file from the file system. The decoder can only use
   * **asynchronous** methods.
   *
   * @param path Path to the file in the file system
   * @param writeCallback Write callback (mandatory)
   * @param metadataCallback Metadata callback
   * @param errorCallback Decoder error callback (mandatory)
   */
  buildWithFileAsync(
    path: string,
    writeCallback: DecoderWriteCallbackAsync,
    metadataCallback: DecoderMetadataCallbackAsync | null,
    errorCallback: DecoderErrorCallbackAsync,
  ): Promise<Decoder>
  /**
   * Builds a {@link Decoder} using an `.ogg` file containing FLAC from the file system. The decoder
   * can only use **asynchronous** methods.
   *
   * @param path Path to the file in the file system
   * @param writeCallback Write callback (mandatory)
   * @param metadataCallback Metadata callback
   * @param errorCallback Decoder error callback (mandatory)
   */
  buildWithOggFileAsync(
    path: string,
    writeCallback: DecoderWriteCallbackAsync,
    metadataCallback: DecoderMetadataCallbackAsync | null,
    errorCallback: DecoderErrorCallbackAsync,
  ): Promise<Decoder>
}

export type DecoderReadCallbackReturnType = Readonly<{
  bytes: number | bigint
  returnValue: EnumValues<DecoderReadStatus>
}>

/**
 * Function that will be called when the decoder needs to read more data from the stream. The API
 * expects to fill the buffer, but is valid to partially fill the buffer.
 *
 * > **Note**: the offset can be a `bigint` if the number cannot be stored in a `number`. **Note**:
 * > The buffer is valid only inside the callback. Write in it anything and don't try to use it
 * > outside the callback.
 *
 * @returns The number of bytes read into the buffer and the {@link DecoderReadStatus}.
 * @see https://xiph.org/flac/api/group__flac__stream__decoder.html#ga7a5f593b9bc2d163884348b48c4285fd
 */
export type DecoderReadCallback = (buffer: Buffer) => DecoderReadCallbackReturnType
/**
 * Function that will be called when the decoder needs to read more data from the stream. The API
 * expects to fill the buffer, but is valid to partially fill the buffer.
 *
 * > **Note**: the offset can be a `bigint` if the number cannot be stored in a `number`. **Note**:
 * > The buffer is valid only inside the callback. Write in it anything and don't try to use it
 * > outside the callback.
 *
 * @returns The number of bytes read into the buffer and the {@link DecoderReadStatus}.
 * @see https://xiph.org/flac/api/group__flac__stream__decoder.html#ga7a5f593b9bc2d163884348b48c4285fd
 */
export type DecoderReadCallbackAsync = (
  buffer: Buffer,
) => PerhapsAsync<DecoderReadCallbackReturnType>

export type DecoderSeekCallbackReturnType = EnumValues<DecoderSeekStatus>
/**
 * Function that will be called when the decoder to seek in the stream.
 *
 * > **Note**: the offset can be a `bigint` if the number cannot be stored in a `number`.
 *
 * @returns The {@link DecoderSeekStatus}.
 * @see https://xiph.org/flac/api/group__flac__stream__decoder.html#ga375614289a1b868f1ead7fa70a581171
 */
export type DecoderSeekCallback = (offset: number | bigint) => DecoderSeekCallbackReturnType
/**
 * Function that will be called when the decoder to seek in the stream.
 *
 * > **Note**: the offset can be a `bigint` if the number cannot be stored in a `number`.
 *
 * @returns The {@link DecoderSeekStatus}.
 * @see https://xiph.org/flac/api/group__flac__stream__decoder.html#ga375614289a1b868f1ead7fa70a581171
 */
export type DecoderSeekCallbackAsync = (
  offset: number | bigint,
) => PerhapsAsync<DecoderSeekCallbackReturnType>

export type DecoderTellCallbackReturnType = {
  offset: number | bigint
  returnValue: EnumValues<DecoderTellStatus>
}
/**
 * Function that will be called when the decoder needs to know where the stream is.
 *
 * > **Note**: the offset can be a `bigint` if the number cannot be stored in a `number`.
 *
 * @param offset You can ignore the offset, or see what is its value (just for fun). Don't expected
 *   something meaningful.
 * @returns The position of the stream in bytes and the {@link DecoderTellStatus}.
 * @see https://xiph.org/flac/api/group__flac__stream__decoder.html#ga02990309a9d30acc43ba01fe48021e39
 */
export type DecoderTellCallback = (offset?: number | bigint) => DecoderTellCallbackReturnType
/**
 * Function that will be called when the decoder needs to know where the stream is.
 *
 * > **Note**: the offset can be a `bigint` if the number cannot be stored in a `number`.
 *
 * @param offset You can ignore the offset, or see what is its value (just for fun). Don't expected
 *   something meaningful.
 * @returns The position of the stream in bytes and the {@link DecoderTellStatus}.
 * @see https://xiph.org/flac/api/group__flac__stream__decoder.html#ga02990309a9d30acc43ba01fe48021e39
 */
export type DecoderTellCallbackAsync = (
  offset?: number | bigint,
) => PerhapsAsync<DecoderTellCallbackReturnType>

export type DecoderLengthCallbackReturnType = {
  length: number | bigint
  returnValue: EnumValues<DecoderLengthStatus>
}
/**
 * Function that will be called when the decoder needs to know the total length of the stream.
 *
 * > **Note**: the length can be a `bigint` if the number cannot be stored in a `number`.
 *
 * @param length You can ignore the length, or see what is its value (just for fun). Don't expected
 *   something meaningful.
 * @returns The length of the stream in bytes and the {@link DecoderLengthStatus}.
 * @see https://xiph.org/flac/api/group__flac__stream__decoder.html#ga02990309a9d30acc43ba01fe48021e39
 */
export type DecoderLengthCallback = (length?: number | bigint) => DecoderLengthCallbackReturnType
/**
 * Function that will be called when the decoder needs to know the total length of the stream.
 *
 * > **Note**: the length can be a `bigint` if the number cannot be stored in a `number`.
 *
 * @param length You can ignore the length, or see what is its value (just for fun). Don't expected
 *   something meaningful.
 * @returns The length of the stream in bytes and the {@link DecoderLengthStatus}.
 * @see https://xiph.org/flac/api/group__flac__stream__decoder.html#ga02990309a9d30acc43ba01fe48021e39
 */
export type DecoderLengthCallbackAsync = (
  length?: number | bigint,
) => PerhapsAsync<DecoderLengthCallbackReturnType>

export type DecoderEOFCallbackReturnType = boolean
/**
 * Function that will be called when the decoder needs to know if the End of File (or Stream) has
 * been reached.
 *
 * @returns `true` if EOF is reached, `false` otherwise.
 */
export type DecoderEOFCallback = () => DecoderEOFCallbackReturnType
/**
 * Function that will be called when the decoder needs to know if the End of File (or Stream) has
 * been reached.
 *
 * @returns `true` if EOF is reached, `false` otherwise.
 */
export type DecoderEOFCallbackAsync = () => PerhapsAsync<DecoderEOFCallbackReturnType>

export type DecoderWriteCallbackReturnType = EnumValues<DecoderWriteStatus>
/**
 * Function that will be called when the decoder has decoded a frame. Contains information about the
 * frame and the decoded (PCM) data separated in channels.
 *
 * > **Note**: The buffers are valid only inside the callback. If you need to use them outside the
 * > callback, use `buffers.map(b => Buffer.from(b))` to make a copy of all of them.
 *
 * @param frame The {@link Frame} struct.
 * @param buffers PCM data for each channel ordered by channel assignment.
 * @returns The {@link DecoderWriteStatus}.
 */
export type DecoderWriteCallback = (
  frame: Frame,
  buffers: Buffer[],
) => DecoderWriteCallbackReturnType
/**
 * Function that will be called when the decoder has decoded a frame. Contains information about the
 * frame and the decoded (PCM) data separated in channels.
 *
 * > **Note**: The buffers are valid only inside the callback. If you need to use them outside the
 * > callback, use `buffers.map(b => Buffer.from(b))` to make a copy of all of them.
 *
 * @param frame The {@link Frame} struct.
 * @param buffers PCM data for each channel ordered by channel assignment.
 * @returns The {@link DecoderWriteStatus}.
 */
export type DecoderWriteCallbackAsync = (
  frame: Frame,
  buffers: Buffer[],
) => PerhapsAsync<DecoderWriteCallbackReturnType>

/**
 * Function that will be called when a metadata block has been read. The metadata object will only
 * be valid inside the callback. If a copy is needed, clone the object with {@link Metadata#clone}.
 */
export type DecoderMetadataCallback = (metadata: AnyMetadata) => void
/**
 * Function that will be called when a metadata block has been read. The metadata object will only
 * be valid inside the callback. If a copy is needed, clone the object with {@link Metadata#clone}.
 */
export type DecoderMetadataCallbackAsync = (metadata: AnyMetadata) => PerhapsAsync<void>

/**
 * Function that will be called when an error while decoding occurs.
 */
export type DecoderErrorCallback = (error: EnumValues<DecoderErrorStatus>) => void
/**
 * Function that will be called when an error while decoding occurs.
 */
export type DecoderErrorCallbackAsync = (
  error: EnumValues<DecoderErrorStatus>,
) => PerhapsAsync<void>
