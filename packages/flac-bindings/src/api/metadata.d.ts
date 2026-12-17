import { MetadataType } from './format.js'
import { Global_Iterator } from './global.js'

// oxfmt-ignore
// NOTE: TS has a limitation in the values inside the enum type (see https://github.com/microsoft/TypeScript/issues/43505)
export type UnknownMetadataTypes = 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 126
export type MetadataTypes = 0 | 1 | 2 | 3 | 4 | 5 | 6 | UnknownMetadataTypes
export type AnyMetadata =
  | ApplicationMetadata
  | CueSheetMetadata
  | PaddingMetadata
  | PictureMetadata
  | SeekTableMetadata
  | StreamInfoMetadata
  | VorbisCommentMetadata
  | UnknownMetadata

/** @see https://xiph.org/flac/api/group__flac__metadata__object.html */
export abstract class Metadata<T extends MetadataTypes = MetadataTypes> {
  readonly type: T
  readonly isLast: boolean
  readonly length: number

  /**
   * Clones the metadata object.
   *
   * @returns A copy of the object.
   * @throws Error if there's no enough memory.
   */
  clone(): this

  /**
   * Clones the metadata object.
   *
   * @returns A copy of the object.
   * @throws Error if there's no enough memory.
   */
  clone(): Metadata<T>

  /**
   * Compares this object with another to see if they are equal.
   *
   * @param other The other object to compare.
   * @returns `true` if they are equal, `false` otherwise.
   * @see https://xiph.org/flac/api/group__flac__metadata__object.html#ga6853bcafe731b1db37105d49f3085349
   */
  isEqual(other: AnyMetadata): boolean

  /**
   * Compares this object with another to see if they are equal.
   *
   * @param other The other object to compare.
   * @returns `true` if they are equal, `false` otherwise.
   * @see https://xiph.org/flac/api/group__flac__metadata__object.html#ga6853bcafe731b1db37105d49f3085349
   */
  isEqual(other: Metadata): false
}

/** @see https://xiph.org/flac/api/structFLAC____StreamMetadata__Application.html */
export class ApplicationMetadata extends Metadata<MetadataType['APPLICATION']> {
  id: Buffer //4 bytes - always
  data: Buffer
}

/** @see https://xiph.org/flac/api/structFLAC____StreamMetadata__CueSheet__Index.html */
export class CueSheetIndex {
  offset: number | bigint
  number: number

  constructor(offset?: number | bigint, number?: number)
}

/** @see https://xiph.org/flac/api/structFLAC____StreamMetadata__CueSheet__Track.html */
export class CueSheetTrack implements Iterable<CueSheetIndex> {
  offset: number | bigint
  number: number
  isrc: string
  type: 0 | 1
  preEmphasis: boolean
  readonly count: number

  /**
   * Clones the CueSheet Track. If the object cannot be cloned, `null` will be returned.
   */
  clone(): CueSheetTrack | null

  /**
   * Returns an iterator which will iterate over the {@link indices} list.
   */
  [Symbol.iterator](): Global_Iterator<CueSheetIndex>
}

/** @see https://xiph.org/flac/api/structFLAC____StreamMetadata__CueSheet.html */
export class CueSheetMetadata
  extends Metadata<MetadataType['CUESHEET']>
  implements Iterable<CueSheetTrack>
{
  mediaCatalogNumber: string
  leadIn: number | bigint
  isCd: boolean
  readonly count: number

  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#ga484f21de7d533e4825cf807d29ef0204 */
  trackResizeIndices(trackNum: number, newIndicesSize: number): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#gae8be6ad7b27a18c91eb0b91dc305e433 */
  trackInsertIndex(trackNum: number, indexNum: number, index: CueSheetIndex): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#gafd40ef6dcc277f99934deee5367cc627 */
  trackInsertBlankIndex(trackNum: number, indexNum: number): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#ga84584f2244b7d8597b8fec1d81ea5fb8 */
  trackDeleteIndex(trackNum: number, indexNum: number): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#gac99e38ed08f342665c63913bd0cc33fc */
  resizeTracks(newTrackSize: number): boolean
  /**
   * > **Note**: the CueSheet Track object is copied, always.
   *
   * @see https://xiph.org/flac/api/group__flac__metadata__object.html#gaa4708c652be442b19227695621b62088
   */
  setTrack(trackNum: number, track: CueSheetTrack): boolean
  /**
   * > **Note**: the CueSheet Track object is copied, always.
   *
   * @see https://xiph.org/flac/api/group__flac__metadata__object.html#gaa974947ae8ec1c86cbb155e0af7593e9
   */
  insertTrack(trackNum: number, track: CueSheetTrack): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#gab4a8c0855971e650df3331daf84d3fd1 */
  insertBlankTrack(trackNum: number): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#gae1912dfbc599c79732025fd5a5f279cc */
  deleteTrack(trackNum: number): boolean
  /**
   * @returns `null` if the CueSheet is legal, a `string` if it is not legal.
   * @see https://xiph.org/flac/api/group__flac__metadata__object.html#ga1a443d9299ce69694ad59bec4519d7b2
   */
  isLegal(checkCDDASubset?: boolean): string | null
  /**
   * @throws Error if {@link isCd} is `false`.
   * @see https://xiph.org/flac/api/group__flac__metadata__object.html#gaff2f825950b3e4dda4c8ddbf8e2f7ecd
   */
  calculateCddbId(): number

  /**
   * Returns an iterator which will iterate over the {@link tracks} list.
   */
  [Symbol.iterator](): Global_Iterator<CueSheetTrack>
}

/** @see https://xiph.org/flac/api/structFLAC____StreamMetadata__Padding.html */
export class PaddingMetadata extends Metadata<MetadataType['PADDING']> {
  /**
   * Creates a new Padding block and, optionally, define the size of it
   *
   * @param size Size of the Padding block
   */
  constructor(size?: number)
}

/** @see https://xiph.org/flac/api/structFLAC____StreamMetadata__Picture.html */
export class PictureMetadata extends Metadata<MetadataType['PICTURE']> {
  pictureType: number
  mimeType: string
  description: string
  width: number
  height: number
  depth: number
  colors: number
  data: Buffer | null

  /**
   * @returns `null` if the Picture object is valid, and a string if it is not valid.
   */
  isLegal(): string | null
}

/**
 * If some of the values does not fit in a `number`, `bigint` will be used instead.
 *
 * @see https://xiph.org/flac/api/structFLAC____StreamMetadata__SeekPoint.html
 */
export class SeekPoint {
  sampleNumber: number | bigint
  streamOffset: number | bigint
  frameSamples: number

  constructor(
    sampleNumber?: number | bigint,
    streamOffset?: number | bigint,
    frameSamples?: number | bigint,
  )
}

/** @see https://xiph.org/flac/api/structFLAC____StreamMetadata__SeekTable.html */
export class SeekTableMetadata
  extends Metadata<MetadataType['SEEKTABLE']>
  implements Iterable<SeekPoint>
{
  readonly count: number
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#gaffa16bae5e3683c983dc137fd56f0c26 */
  resizePoints(n: number): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#gaa1a69eb95a3c17aa973466589e85f3c1 */
  setPoint(pos: number, seekPoint: SeekPoint): void
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#ga794109d40ff0065659c005f1cf86d3c9 */
  insertPoint(pos: number, seekPoint: SeekPoint): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#ga8e42ac803f857eaa7814838c49a15c5f */
  deletePoint(pos: number): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#gacd3e1b83fabc1dabccb725b2876c8f53 */
  isLegal(): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#ga6280327ed000ee85846a5533fd40a33b */
  templateAppendPlaceholders(num: number): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#ga0b3aca4fbebc206cd79f13ac36f653f0 */
  templateAppendPoint(sampleNumber: number | bigint): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#gac838116fa0e48242651944ab94bab508 */
  templateAppendPoints(sampleNumbers: Array<number | bigint>): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#ga7dcbd38a3a71a8aa26e93a6992a8f83e */
  templateAppendSpacedPoints(num: number, totalSamples: number | bigint): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#ga6bce5ee9332ea070d65482a2c1ce1c2d */
  templateAppendSpacedPointsBySamples(samples: number, totalSamples: number | bigint): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#gafb0449b639ba5c618826d893c2961260 */
  templateSort(compact?: boolean): boolean

  /**
   * Returns an iterator that will iterate over the {@link points} list.
   */
  [Symbol.iterator](): Global_Iterator<SeekPoint>
}

/** @see https://xiph.org/flac/api/structFLAC____StreamMetadata__StreamInfo.html */
export class StreamInfoMetadata extends Metadata<MetadataType['STREAMINFO']> {
  minBlocksize: number
  maxBlocksize: number
  minFramesize: number
  maxFramesize: number
  channels: number
  bitsPerSample: number
  sampleRate: number
  totalSamples: number | bigint
  md5sum: Buffer
}

/** @see https://xiph.org/flac/api/structFLAC____StreamMetadata__Unknown.html */
export class UnknownMetadata extends Metadata<UnknownMetadataTypes> {
  //From 7 to 126
  readonly data: Buffer | null

  constructor(type?: number)
}

/** @see https://xiph.org/flac/api/structFLAC____StreamMetadata__VorbisComment.html */
export class VorbisCommentMetadata
  extends Metadata<MetadataType['VORBIS_COMMENT']>
  implements Iterable<string>
{
  vendorString: string
  readonly count: number

  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#ga829152404c9d160c7bc67699dd7f857e */
  resizeComments(newSize: number): boolean
  /**
   * > **Note**: the string is always copied, no extra care is needed.
   *
   * @see https://xiph.org/flac/api/group__flac__metadata__object.html#gaefadb16fe0fff9600beab0edbac8d226
   */
  setComment(pos: number, entry: string): boolean
  /**
   * > **Note**: the string is always copied, no extra care is needed.
   *
   * @see https://xiph.org/flac/api/group__flac__metadata__object.html#ga44ec196a99c8cd7d1d50817c8532ddb3
   */
  insertComment(pos: number, entry: string): boolean
  /**
   * > **Note**: the string is always copied, no extra care is needed.
   *
   * @see https://xiph.org/flac/api/group__flac__metadata__object.html#ga889b8b9c5bbd1070a1214c3da8b72863
   */
  appendComment(entry: string): boolean
  /**
   * > **Note**: the string is always copied, no extra care is needed.
   *
   * @see https://xiph.org/flac/api/group__flac__metadata__object.html#ga0608308e8c4c09aa610747d8dff90a34
   */
  replaceComment(entry: string, replaceAll?: boolean): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#gafe14896322f7d638f5de0c61addd1dc7 */
  deleteComment(pos: number): boolean
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#ga23d79d11e427e1590f406a7137c8bff2 */
  findEntryFrom(initialPos: number, key: string): number
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#ga017d743b3200a27b8567ef33592224b8 */
  removeEntryMatching(key: string): -1 | 0 | 1
  /** @see https://xiph.org/flac/api/group__flac__metadata__object.html#ga5a3ff5856098c449622ba850684aec75 */
  removeEntriesMatching(key: string): number
  /**
   * Easy way to get the value of a tag. It returns only the value of the tag.
   *
   * @param key Tag key to find and retrieve
   * @returns The value of the entry if found, or `null` otherwise.
   */
  get(key: string): string | null

  /**
   * Returns an iterator that will iterate over the {@link comments} list.
   */
  [Symbol.iterator](): Global_Iterator<string>
}
