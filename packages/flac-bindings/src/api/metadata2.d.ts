import { EnumValues, Global_Iterator, PerhapsAsync, ReverseEnum } from './global.js'
import { AnyMetadata, MetadataTypes } from './metadata.js'

/**
 * Metadata Level 2 Chain class.
 *
 * @see https://xiph.org/flac/api/group__flac__metadata__level2.html
 */
export class Chain {
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga8e74773f8ca2bb2bc0b56a65ca0299f4 */
  status(): EnumValues<ChainStatus>
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga5a4f2056c30f78af5a79f6b64d5bfdcd */
  read(path: string): void
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga5a4f2056c30f78af5a79f6b64d5bfdcd */
  readAsync(path: string): Promise<void>
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga3995010aab28a483ad9905669e5c4954 */
  readOgg(path: string): void
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga3995010aab28a483ad9905669e5c4954 */
  readOggAsync(path: string): Promise<void>
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga595f55b611ed588d4d55a9b2eb9d2add */
  readWithCallbacks(callbacks: IOCallbacks): Promise<void>
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#gaccc2f991722682d3c31d36f51985066c */
  readOggWithCallbacks(callbacks: IOCallbacks): Promise<void>
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga46bf9cf7d426078101b9297ba80bb835 */
  write(padding?: boolean, preserve?: boolean): void
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga7a4e69cb6201d19dce066418ccaeeaa5 */
  writeNewFile(filename: string, padding?: boolean): void
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga46bf9cf7d426078101b9297ba80bb835 */
  writeAsync(padding?: boolean, preserve?: boolean): Promise<void>
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga70532b3705294dc891d8db649a4d4843 */
  writeWithCallbacks(callbacks: IOCallbacks, usePadding?: boolean): Promise<void>
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga72facaa621e8d798036a4a7da3643e41 */
  writeWithCallbacksAndTempFile(
    usePadding: boolean,
    callbacks: IOCallbacks,
    tempCallbacks: IOCallbacks,
  ): Promise<void>
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga7a4e69cb6201d19dce066418ccaeeaa5 */
  writeNewFileAsync(filename: string, padding?: boolean): Promise<void>
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga46602f64d423cfe5d5f8a4155f8a97e2 */
  checkIfTempFileIsNeeded(usePadding?: boolean): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga0a43897914edb751cb87f7e281aff3dc */
  mergePadding(): void
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga82b66fe71c727adb9cf80a1da9834ce5 */
  sortPadding(): void
  /**
   * Creates an iterator of the chain and returns it.
   *
   * @returns An iterator for this chain
   */
  createIterator(): Iterator

  static Status: ChainStatus
  static StatusString: ReverseEnum<ChainStatus>
}

/**
 * Metadata Level 2 Iterator class which implements the iterable interface.
 *
 * @see https://xiph.org/flac/api/group__flac__metadata__level2.html
 */
export class Iterator implements Iterable<AnyMetadata> {
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga2e93196b17a1c73e949e661e33d7311a */
  init(chain: Chain): void
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga60449d0c1d76a73978159e3aa5e79459 */
  next(): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#gaa28df1c5aa56726f573f90e4bae2fe50 */
  prev(): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga83ecb59ffa16bfbb1e286e64f9270de1 */
  getBlockType(): MetadataTypes
  /**
   * > **Note**: The metadata is valid while the Chain is still alive.
   *
   * @see https://xiph.org/flac/api/group__flac__metadata__level2.html#gad3e7fbc3b3d9c192a3ac425c7b263641
   */
  getBlock(): AnyMetadata
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#gaf61795b21300a2b0c9940c11974aab53 */
  setBlock(metadata: AnyMetadata): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#gadf860af967d2ee483be01fc0ed8767a9 */
  deleteBlock(padding?: boolean): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga8ac45e2df8b6fd6f5db345c4293aa435 */
  insertBlockBefore(metadata: AnyMetadata): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#ga55e53757f91696e2578196a2799fc632 */
  insertBlockAfter(metadata: AnyMetadata): boolean

  /**
   * Returns an iterator that will iterate over all the metadata objects.
   */
  [Symbol.iterator]: () => Global_Iterator<AnyMetadata>
}

/** @see https://xiph.org/flac/api/group__flac__metadata__level2.html#gafe2a924893b0800b020bea8160fd4531 */
export interface ChainStatus {
  OK: 0
  ILLEGAL_INPUT: 1
  ERROR_OPENING_FILE: 2
  NOT_A_FLAC_FILE: 3
  NOT_WRITABLE: 4
  BAD_METADATA: 5
  READ_ERROR: 6
  SEEK_ERROR: 7
  WRITE_ERROR: 8
  RENAME_ERROR: 9
  UNLINK_ERROR: 10
  MEMORY_ALLOCATION_ERROR: 11
  INTERNAL_ERROR: 12
  INVALID_CALLBACKS: 13
  READ_WRITE_MISMATCH: 14
  WRONG_WRITE_CALL: 15
}

/**
 * JS Friendly interface for the IO Callbacks.
 *
 * @see https://xiph.org/flac/api/structFLAC____IOCallbacks.html
 */
export interface IOCallbacks {
  /**
   * Read operation callback. It must read a multiple of `sizeOfItem` bytes.
   *
   * @param outputBuffer Buffer where to write the data after reading.
   * @param sizeOfItem The size of an item to read in bytes.
   * @param numberOfItems The number of items to read.
   * @returns The number of bytes read.
   */
  read?: (
    outputBuffer: Buffer,
    sizeOfItem: number,
    numberOfItems: number,
  ) => PerhapsAsync<number | bigint>

  /**
   * Write operation callback. It must write a multiple of `sizeOfItem` bytes.
   *
   * @param inputBuffer Buffer with the data to be written.
   * @param sizeOfItem The size of an item to read in bytes.
   * @param numberOfItems The number of items to read.
   * @returns The number of bytes written.
   */
  write?: (
    inputBuffer: Buffer,
    sizeOfItem: number,
    numberOfItems: number,
  ) => PerhapsAsync<number | bigint>

  /**
   * Seek operation callback.
   *
   * @param offset Position offset where to move, relative to `whence`.
   * @param whence Relative mark. 0 (`set`) is relative to the beginning of the stream. 1 (`cur`) is
   *   relative to the current position. 2 (`end`) is relative to the end of the stream.
   * @returns 0 on success, -1 on error.
   */
  seek?: (offset: number | bigint, whence: 'set' | 'cur' | 'end') => PerhapsAsync<0 | -1>

  /**
   * Tell operation callback.
   *
   * @returns The current position in bytes of the stream or -1 in case of error.
   */
  tell?: () => PerhapsAsync<number | bigint>

  /**
   * EOF check callback.
   *
   * @returns `true` if the End Of File is reached, `false` otherwise.
   */
  eof?: () => PerhapsAsync<boolean>

  /**
   * Close operation callback.
   *
   * @returns 0 on success, -1 on error.
   */
  close: () => PerhapsAsync<0 | -1>
}
