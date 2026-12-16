import { EnumValues, Global_Iterator, ReverseEnum } from './global.js'
import { AnyMetadata, MetadataTypes } from './metadata.js';

/**
 * Metadata Level 1 iterator with an iterable interface implemented.
 * @see https://xiph.org/flac/api/group__flac__metadata__level1.html
 */
export class SimpleIterator implements Iterable<AnyMetadata>, AsyncIterable<AnyMetadata> {
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#gae8fd236fe6049c61f7f3b4a6ecbcd240 */
  status(): EnumValues<SimpleIteratorStatus>;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#gaba8daf276fd7da863a2522ac050125fd */
  init(path: string, readOnly?: boolean, preserve?: boolean): void;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#gaba8daf276fd7da863a2522ac050125fd */
  initAsync(path: string, readOnly?: boolean, preserve?: boolean): Promise<void>;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#ga5150ecd8668c610f79192a2838667790 */
  isWritable(): boolean;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#gabb7de0a1067efae353e0792dc6e51905 */
  next(): boolean;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#gabb7de0a1067efae353e0792dc6e51905 */
  nextAsync(): Promise<boolean>;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#ga6db5313b31120b28e210ae721d6525a8 */
  prev(): boolean;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#ga6db5313b31120b28e210ae721d6525a8 */
  prevAsync(): Promise<boolean>;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#ga9eb215059840960de69aa84469ba954f */
  isLast(): boolean;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#gade0a61723420daeb4bc226713671c6f0 */
  getBlockOffset(): number | bigint;
  /**
   * @see https://xiph.org/flac/api/group__flac__metadata__level1.html#ga17b61d17e83432913abf4334d6e0c073
   * @see {@link metadata.MetadataType}
   **/
  getBlockType(): MetadataTypes;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#ga93ec66e9cfb99f04ce4125b8be906cef */
  getBlockLength(): number;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#gad4fea2d7d98d16e75e6d8260f690a5dc */
  getApplicationId(): Buffer | null;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#gad4fea2d7d98d16e75e6d8260f690a5dc */
  getApplicationIdAsync(): Promise<Buffer | null>;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#ga1b7374cafd886ceb880b050dfa1e387a */
  getBlock(): AnyMetadata | null;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#ga1b7374cafd886ceb880b050dfa1e387a */
  getBlockAsync(): Promise<AnyMetadata | null>;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#gae1dd863561606658f88c492682de7b80 */
  setBlock(metadata: AnyMetadata, pad?: boolean): boolean;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#gae1dd863561606658f88c492682de7b80 */
  setBlockAsync(metadata: AnyMetadata, pad?: boolean): Promise<boolean>;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#ga7a0c00e93bb37324a20926e92e604102 */
  insertBlockAfter(metadata: AnyMetadata, pad?: boolean): boolean;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#ga7a0c00e93bb37324a20926e92e604102 */
  insertBlockAfterAsync(metadata: AnyMetadata, pad?: boolean): Promise<boolean>;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#gac3116c8e6e7f59914ae22c0c4c6b0a23 */
  deleteBlock(pad?: boolean): boolean;
  /** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#gac3116c8e6e7f59914ae22c0c4c6b0a23 */
  deleteBlockAsync(pad?: boolean): Promise<boolean>;

  /**
   * Returns an iterator that iterates over the metadata blocks.
   */
  [Symbol.iterator]: () => Global_Iterator<AnyMetadata>;

  /**
   * Returns an async iterator that iterates over the metadata blocks.
   */
  [Symbol.asyncIterator]: () => AsyncIterator<AnyMetadata, undefined, AnyMetadata>;

  static Status: SimpleIteratorStatus;
  static StatusString: ReverseEnum<SimpleIteratorStatus>;
}

/** @see https://xiph.org/flac/api/group__flac__metadata__level1.html#gac926e7d2773a05066115cac9048bbec9 */
export interface SimpleIteratorStatus {
  OK: 0;
  ILLEGAL_INPUT: 1;
  ERROR_OPENING_FILE: 2;
  NOT_A_FLAC_FILE: 3;
  NOT_WRITABLE: 4;
  BAD_METADATA: 5;
  READ_ERROR: 6;
  SEEK_ERROR: 7;
  WRITE_ERROR: 8;
  RENAME_ERROR: 9;
  UNLINK_ERROR: 10;
  MEMORY_ALLOCATION_ERROR: 11;
  INTERNAL_ERROR: 12;
}
