import { ReverseEnum } from './global.js'
import { CueSheetMetadata, PictureMetadata, SeekTableMetadata } from './metadata.js'

/** @see https://xiph.org/flac/api/group__flac__format.html */
export interface MetadataType {
  STREAMINFO: 0;
  PADDING: 1;
  APPLICATION: 2;
  SEEKTABLE: 3;
  VORBIS_COMMENT: 4;
  CUESHEET: 5;
  PICTURE: 6;
  UNDEFINED: 7;
  MAX_METADATA_TYPE: 126;
}

/** @see https://xiph.org/flac/api/group__flac__format.html */
export interface EntropyCodingMethodType {
  PARTITIONED_RICE: 0;
  PARTITIONED_RICE2: 1;
}

/** @see https://xiph.org/flac/api/group__flac__format.html */
export interface SubframeType {
  CONSTANT: 0;
  VERBATIM: 1;
  FIXED: 2;
  LPC: 3;
}

/** @see https://xiph.org/flac/api/group__flac__format.html */
export interface ChannelAssignment {
  INDEPENDENT: 0;
  LEFT_SIDE: 1;
  RIGHT_SIDE: 2;
  MID_SIDE: 3;
}

/** @see https://xiph.org/flac/api/group__flac__format.html */
export interface FrameNumberType {
  FRAME_NUMBER: 0;
  SAMPLE_NUMBER: 1;
}

/** @see https://xiph.org/flac/api/group__flac__format.html */
export interface StreamMetadataPictureType {
  OTHER: 0;
  FILE_ICON_STANDARD: 1;
  FILE_ICON: 2;
  FRONT_COVER: 3;
  BACK_COVER: 4;
  LEAFLET_PAGE: 5;
  MEDIA: 6;
  LEAD_ARTIST: 7;
  ARTIST: 8;
  CONDUCTOR: 9;
  BAND: 10;
  COMPOSER: 11;
  LYRICIST: 12;
  RECORDING_LOCATION: 13;
  DURING_RECORDING: 14;
  DURING_PERFORMANCE: 15;
  VIDEO_SCREEN_CAPTURE: 16;
  FISH: 17;
  ILLUSTRATION: 18;
  BAND_LOGOTYPE: 19;
  PUBLISHER_LOGOTYPE: 20;
  UNDEFINED: 21;
}

/** @see https://xiph.org/flac/api/group__flac__format.html#ga52e2616f9a0b94881cd7711c18d62a35 */
export const VERSION_STRING: string;
/** @see https://xiph.org/flac/api/group__flac__format.html#gad5cccab0de3adda58914edf3c31fd64f */
export const VENDOR_STRING: string;
export const STREAM_SYNC: number;
export const STREAM_SYNC_STRING: string;

export const API_SUPPORTS_OGG_FLAC: boolean;

export const MAX_METADATA_TYPE_CODE: number;
export const MIN_BLOCK_SIZE: number;
export const MAX_BLOCK_SIZE: number;
export const SUBSET_MAX_BLOCK_SIZE_48000HZ: number;
export const MAX_CHANNELS: number;
export const MIN_BITS_PER_SAMPLE: number;
export const MAX_BITS_PER_SAMPLE: number;
export const REFERENCE_CODEC_MAX_BITS_PER_SAMPLE: number;
export const MAX_SAMPLE_RATE: number;
export const MAX_LPC_ORDER: number;
export const SUBSET_MAX_LPC_ORDER_48000HZ: number;
export const MIN_QLP_COEFF_PRECISION: number;
export const MAX_QLP_COEFF_PRECISION: number;
export const MAX_FIXED_ORDER: number;
export const MAX_RICE_PARTITION_ORDER: number;
export const SUBSET_MAX_RICE_PARTITION_ORDER: number;

/** @see https://xiph.org/flac/api/group__flac__format.html#ga985a32bf66e3a69a48e8f9ccd7c5e2e9 */
export function sampleRateIsValid(sampleRate: number | bigint): boolean;
/** @see https://xiph.org/flac/api/group__flac__format.html#ga5370258a7aae32ad18b4c69fbd5e4a36 */
export function blocksizeIsSubset(blockSize: number | bigint, sampleRate: number | bigint): boolean;
/** @see https://xiph.org/flac/api/group__flac__format.html#gae305f200f9f4fca80f8ee3d004cf1164 */
export function sampleRateIsSubset(sampleRate: number | bigint): boolean;
/** @see https://xiph.org/flac/api/group__flac__format.html#gae5fb55cd5977ebf178c5b38da831c057 */
export function vorbiscommentEntryNameIsLegal(key: string): boolean;
/** @see https://xiph.org/flac/api/group__flac__format.html#gad4509984c8a8a0b926a4fb1ba25ec449 */
export function vorbiscommentEntryValueIsLegal(value: string): boolean;
/** @see https://xiph.org/flac/api/group__flac__format.html#gab98da8754f99fdf7ba0583275b200de3 */
export function vorbiscommentEntryIsLegal(entry: string): boolean;
/** @see https://xiph.org/flac/api/group__flac__format.html#ga02ed0843553fb8f718fe8e7c54d12244 */
export function seektableIsLegal(seekTable: SeekTableMetadata): boolean;
/** @see https://xiph.org/flac/api/group__flac__format.html#ga64dede2811616c7aa41caaed9c855cd4 */
export function seektableSort(seekTable: SeekTableMetadata): number;
/** @see https://xiph.org/flac/api/group__flac__format.html#gaa9ed0fa4ed04dbfdaa163d0f5308c080 */
export function cuesheetIsLegal(cueSheet: CueSheetMetadata): string | null;
/** @see https://xiph.org/flac/api/group__flac__format.html#ga82ca3ffc97c106c61882134f1a7fb1be */
export function pictureIsLegal(picture: PictureMetadata): string | null;

export const MetadataType: MetadataType;
export const MetadataTypeString: ReverseEnum<MetadataType>;
export const EntropyCodingMethodType: EntropyCodingMethodType;
export const EntropyCodingMethodTypeString: ReverseEnum<EntropyCodingMethodType>;
export const SubframeType: SubframeType;
export const SubframeTypeString: ReverseEnum<SubframeType>;
export const ChannelAssignment: ChannelAssignment;
export const ChannelAssignmentString: ReverseEnum<ChannelAssignment>;
export const FrameNumberType: FrameNumberType;
export const FrameNumberTypeString: ReverseEnum<FrameNumberType>;
export const PictureType: StreamMetadataPictureType;
export const PictureTypeString: ReverseEnum<StreamMetadataPictureType>;
