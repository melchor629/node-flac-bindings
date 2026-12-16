/** @see https://xiph.org/flac/api/structFLAC____FrameHeader.html */
export interface Header {
  blocksize: number;
  sampleRate: number;
  channels: number;
  channelAssignment: 0 | 1 | 2 | 3;
  bitsPerSample: number;
  crc: number;
  frameNumber?: number;
  sampleNumber?: number;
}

/** @see https://xiph.org/flac/api/structFLAC____FrameFooter.html */
export interface Footer {
  crc: number;
}

/** @see https://xiph.org/flac/api/structFLAC____Subframe.html */
export interface SubFrame<T extends 0 | 1 | 2 | 3 = 0 | 1 | 2 | 3> {
  type: T;
  wastedBits: number;
}

/** @see https://xiph.org/flac/api/structFLAC____Subframe__Constant.html */
export interface ConstantSubFrame extends SubFrame<0> {
  value: number;
}

/** @see https://xiph.org/flac/api/structFLAC____Subframe__Verbatim.html */
export interface VerbatimSubFrame extends SubFrame<1> {
  data: Buffer;
}

/** @see https://xiph.org/flac/api/structFLAC____Subframe__Fixed.html */
export interface FixedSubFrame extends SubFrame<2> {
  entropyCodingMethod: unknown;
  order: number;
  warmup: number[];
  residual: Buffer;
}

/** @see https://xiph.org/flac/api/structFLAC____Subframe__LPC.html */
export interface LPCSubFrame extends SubFrame<3> {
  entropyCodingMethod: unknown;
  order: number;
  qlpCoeffPrecision: number;
  quantizationLevel: number;
  warmup: number[];
  qlpCoeff: number[];
  residual: Buffer;
}

/** @see https://xiph.org/flac/api/structFLAC____Frame.html */
export interface Frame {
  footer: Footer;
  header: Header;
  subframes: Array<ConstantSubFrame | VerbatimSubFrame | FixedSubFrame | LPCSubFrame>;
}
