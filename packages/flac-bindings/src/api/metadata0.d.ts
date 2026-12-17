import {
  CueSheetMetadata,
  PictureMetadata,
  StreamInfoMetadata,
  VorbisCommentMetadata,
} from './metadata.js'

/** @see https://xiph.org/flac/api/group__flac__metadata__level0.html#ga804b42d9da714199b4b383ce51078d51 */
export function getStreaminfo(path: string): StreamInfoMetadata | null

/** @see https://xiph.org/flac/api/group__flac__metadata__level0.html#ga804b42d9da714199b4b383ce51078d51 */
export function getStreaminfoAsync(path: string): Promise<StreamInfoMetadata | null>

/** @see https://xiph.org/flac/api/group__flac__metadata__level0.html#ga1626af09cd39d4fa37d5b46ebe3790fd */
export function getTags(path: string): VorbisCommentMetadata | null

/** @see https://xiph.org/flac/api/group__flac__metadata__level0.html#ga1626af09cd39d4fa37d5b46ebe3790fd */
export function getTagsAsync(path: string): Promise<VorbisCommentMetadata | null>

/** @see https://xiph.org/flac/api/group__flac__metadata__level0.html#ga0f47949dca514506718276205a4fae0b */
export function getCuesheet(path: string): CueSheetMetadata | null

/** @see https://xiph.org/flac/api/group__flac__metadata__level0.html#ga0f47949dca514506718276205a4fae0b */
export function getCuesheetAsync(path: string): Promise<CueSheetMetadata | null>

/** @see https://xiph.org/flac/api/group__flac__metadata__level0.html#ga0c9cd22296400c8ce16ee1db011342cb */
export function getPicture(
  path: string,
  type?: number,
  maxWidth?: number,
  maxHeight?: number,
  maxDepth?: number,
  maxColors?: number,
): PictureMetadata | null

/** @see https://xiph.org/flac/api/group__flac__metadata__level0.html#ga0c9cd22296400c8ce16ee1db011342cb */
export function getPictureAsync(
  path: string,
  type?: number,
  maxWidth?: number,
  maxHeight?: number,
  maxDepth?: number,
  maxColors?: number,
): Promise<PictureMetadata | null>
