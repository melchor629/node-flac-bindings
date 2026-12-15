import {
  describe,
  expect,
  it as baseTest,
} from 'vitest'
import { api } from '../../src/index.js'
import {
  audioFilesFixture,
  flacCallbacksFixture,
  joinIntoInterleaved,
  loopPcmAudioFixture,
  tempFixture,
} from '../helper/index.js'
import { metadata } from '../../src/api.js'

const it = baseTest
  .extend(...audioFilesFixture)
  .extend(...tempFixture)
  .extend(...loopPcmAudioFixture)
  .extend(...flacCallbacksFixture)

describe('encode & decode: sync api', () => {
  it('decode using stream (non-ogg)', async ({ pathForFile, loopPcmAudio, flacCallbacks }) => {
    const callbacks = flacCallbacks.sync(api.Decoder, pathForFile('loop.flac'), 'r')
    const allBuffers: Buffer[][]= []
    const dec = new api.DecoderBuilder().buildWithStream(
      callbacks.read,
      callbacks.seek,
      callbacks.tell,
      callbacks.length,
      callbacks.eof,
      (_, buffers) => {
        allBuffers.push(buffers.map((b) => Buffer.from(b)))
        return 0
      },
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    expect(dec.processUntilEndOfMetadata()).toBeTruthy()
    expect(dec.processUntilEndOfStream()).toBeTruthy()
    expect(dec.flush()).toBeTruthy()
    expect(dec.finish()).not.toBeNull()

    const [finalBuffer, samples] = joinIntoInterleaved(allBuffers)
    expect(samples).toStrictEqual(loopPcmAudio.totalSamples)
    await loopPcmAudio.compare(finalBuffer, 32)
  })

  it('decode using stream (ogg)', async ({ flacCallbacks, pathForFile, loopPcmAudio }) => {
    const callbacks = flacCallbacks.sync(api.Decoder, pathForFile('loop.oga'), 'r')
    const allBuffers: Buffer[][]= []
    const dec = new api.DecoderBuilder().buildWithOggStream(
      callbacks.read,
      callbacks.seek,
      callbacks.tell,
      callbacks.length,
      callbacks.eof,
      (_, buffers) => {
        allBuffers.push(buffers.map((b) => Buffer.from(b)))
        return 0
      },
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    expect(dec.processUntilEndOfMetadata()).toBeTruthy()
    expect(dec.processUntilEndOfStream()).toBeTruthy()
    expect(dec.flush()).toBeTruthy()
    expect(dec.finish()).not.toBeNull()

    const [finalBuffer, samples] = joinIntoInterleaved(allBuffers)
    expect(samples).toStrictEqual(loopPcmAudio.totalSamples)
    await loopPcmAudio.compare(finalBuffer, 32)
  })

  it('decode using file (non-ogg)', async ({ pathForFile, loopPcmAudio }) => {
    const allBuffers: Buffer[][]= []
    const dec = new api.DecoderBuilder().buildWithFile(
      pathForFile('loop.flac'),
      (_, buffers) => {
        allBuffers.push(buffers.map((b) => Buffer.from(b)))
        return 0
      },
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    expect(dec.processUntilEndOfMetadata()).toBeTruthy()
    expect(dec.processUntilEndOfStream()).toBeTruthy()
    expect(dec.flush()).toBeTruthy()
    expect(dec.finish()).not.toBeNull()

    const [finalBuffer, samples] = joinIntoInterleaved(allBuffers)
    expect(samples).toStrictEqual(loopPcmAudio.totalSamples)
    await loopPcmAudio.compare(finalBuffer, 32)
  })

  it('decode using file (ogg)', async ({ pathForFile, loopPcmAudio }) => {
    const allBuffers: Buffer[][]= []
    const dec = new api.DecoderBuilder().buildWithOggFile(
      pathForFile('loop.oga'),
      (_, buffers) => {
        allBuffers.push(buffers.map((b) => Buffer.from(b)))
        return 0
      },
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    expect(dec.processUntilEndOfMetadata()).toBeTruthy()
    expect(dec.processUntilEndOfStream()).toBeTruthy()
    expect(dec.flush()).toBeTruthy()
    expect(dec.finish()).not.toBeNull()

    const [finalBuffer, samples] = joinIntoInterleaved(allBuffers)
    expect(samples).toStrictEqual(loopPcmAudio.totalSamples)
    await loopPcmAudio.compare(finalBuffer, 32)
  })

  it('decoder should be able to skip a frame', ({ pathForFile }) => {
    const dec = new api.DecoderBuilder().buildWithFile(
      pathForFile('loop.flac'),
      () => 0,
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    expect(dec.processUntilEndOfMetadata()).toBeTruthy()
    expect(dec.processSingle()).toBeTruthy()
    expect(dec.skipSingleFrame()).toBeTruthy()
    expect(dec.processSingle()).toBeTruthy()
    expect(dec.flush()).toBeTruthy()
    expect(dec.finish()).not.toBeNull()
  })

  it('decoder should be able to seek to a sample', ({ flacCallbacks, pathForFile, loopPcmAudio }) => {
    const callbacks = flacCallbacks.sync(api.Decoder, pathForFile('loop.flac'), 'r')
    const dec = new api.DecoderBuilder().buildWithStream(
      callbacks.read,
      callbacks.seek,
      callbacks.tell,
      callbacks.length,
      callbacks.eof,
      () => 0,
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    expect(dec.processUntilEndOfMetadata()).toBeTruthy()
    expect(dec.processSingle()).toBeTruthy()
    expect(dec.seekAbsolute(loopPcmAudio.totalSamples / 5)).toBeTruthy()
    expect(dec.getDecodePosition()).toBe(157036)
    expect(dec.processSingle()).toBeTruthy()
    expect(dec.flush()).toBeTruthy()
    expect(dec.finish()).not.toBeNull()
  })

  it('decoder should be able to decode one chained link', ({ flacCallbacks, pathForFile }) => {
    const callbacks = flacCallbacks.sync(api.Decoder, pathForFile('chained.oga'), 'r')
    const dec = new api.DecoderBuilder().setDecodeChainedStream(true).buildWithOggStream(
      callbacks.read,
      callbacks.seek,
      callbacks.tell,
      callbacks.length,
      callbacks.eof,
      () => 0,
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    expect(dec.processUntilEndOfLink()).toBeTruthy()
    expect(dec.getState()).toBe(api.Decoder.State.END_OF_LINK)
    expect(dec.finishLink()).toBeTruthy()
    expect(dec.getState()).toBe(api.Decoder.State.SEARCH_FOR_METADATA)
    expect(dec.getDecodePosition()).toBeNull()
    expect(dec.finish()).not.toBeNull()
  })

  it('decoder should be able to skip one chained link', ({ flacCallbacks, pathForFile }) => {
    const callbacks = flacCallbacks.sync(api.Decoder, pathForFile('chained.oga'), 'r')
    const dec = new api.DecoderBuilder().setDecodeChainedStream(true).buildWithOggStream(
      callbacks.read,
      callbacks.seek,
      callbacks.tell,
      callbacks.length,
      callbacks.eof,
      () => 0,
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    expect(dec.skipSingleLink()).toBeTruthy()
    expect(dec.getState()).toBe(api.Decoder.State.SEARCH_FOR_METADATA)
    expect(dec.getDecodePosition()).toBeNull()
    expect(dec.finish()).not.toBeNull()
  })

  it('decoder should be able to count links', ({ flacCallbacks, pathForFile }) => {
    const callbacks = flacCallbacks.sync(api.Decoder, pathForFile('chained.oga'), 'r')
    const dec = new api.DecoderBuilder().setDecodeChainedStream(true).buildWithOggStream(
      callbacks.read,
      callbacks.seek,
      callbacks.tell,
      callbacks.length,
      callbacks.eof,
      () => 0,
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    expect(dec.findTotalSamples()).toBe(165375 * 3)

    const links = dec.getLinkLengths()
    expect(links).toEqual([165375, 165375, 165375])
    expect(dec.finish()).not.toBeNull()
  })

  it('decoder fails counting links if are not indexed', ({ flacCallbacks, pathForFile }) => {
    const callbacks = flacCallbacks.sync(api.Decoder, pathForFile('chained.oga'), 'r')
    const dec = new api.DecoderBuilder().setDecodeChainedStream(true).buildWithOggStream(
      callbacks.read,
      callbacks.seek,
      callbacks.tell,
      callbacks.length,
      callbacks.eof,
      () => 0,
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    expect(() => dec.getLinkLengths()).toThrow('Decode has not indexed the stream yet')
  })

  it('decoder should emit metadata', ({ pathForFile }) => {
    const metadataBlocks: metadata.AnyMetadata[] = []
    const dec = new api.DecoderBuilder().buildWithFile(
      pathForFile('loop.flac'),
      () => 0,
      (metadata) => {
        metadataBlocks.push(metadata)
        return 0
      },

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    expect(dec.processSingle()).toBeTruthy()
    expect(dec.finish()).not.toBeNull()

    expect(metadataBlocks).toHaveLength(1)
  })

  it('decoder can get total samples (file)', ({ pathForFile }) => {
    const dec = new api.DecoderBuilder()
      .setDecodeChainedStream(true)
      .buildWithOggFile(
        pathForFile('chained.oga'),
        () => 0,
        null,
        (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
      )

    const totalSamples = dec.findTotalSamples()
    expect(dec.finish()).not.toBeNull()

    expect(totalSamples).toBe(496125)
  })

  it('decoder cannot get total samples (stream)', ({ flacCallbacks, pathForFile }) => {
    const callbacks = flacCallbacks.sync(api.Decoder, pathForFile('loop.flac'), 'r')
    const dec = new api.DecoderBuilder()
      .buildWithStream(
        callbacks.read,
        null,
        null,
        callbacks.length,
        callbacks.eof,
        () => 0,
        null,
        (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
      )

    const totalSamples = dec.findTotalSamples()
    expect(dec.finish()).not.toBeNull()

    expect(totalSamples).toBe(0)
  })

  it('decoder get other properties work', ({ pathForFile, loopPcmAudio }) => {
    const dec = new api.DecoderBuilder()
      .setMd5Checking(true)
      .setOggSerialNumber(0x11223344)
      .setMetadataIgnore(1)
      .buildWithFile(
        pathForFile('loop.flac'),
        () => 0,
        () => 0,

        (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
      )

    expect(dec.processUntilEndOfMetadata()).toBeTruthy()
    expect(dec.processSingle()).toBeTruthy()

    expect(dec.getChannels()).toBe(2)
    expect(dec.getBitsPerSample()).toBe(24)
    expect(dec.getSampleRate()).toBe(44100)
    expect(dec.getChannelAssignment()).toStrictEqual(api.format.ChannelAssignment.MID_SIDE)
    expect(dec.getBlocksize()).toBe(4096)
    expect(dec.getTotalSamples()).toStrictEqual(loopPcmAudio.totalSamples)
    expect(dec.getMd5Checking()).toBeTruthy()
    expect(dec.getDecodePosition()).toBe(22862)

    expect(dec.finish()).toBeNull()
  })

  it('encode using stream (non-ogg)', async ({ flacCallbacks, temp, loopPcmAudio }) => {
    const tmpFile = await temp.createFile('encode-decode.sync-api')
    const callbacks = flacCallbacks.sync(api.Encoder, tmpFile.path, 'w')

    const enc = new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithStream(
        callbacks.write,
        callbacks.seek,
        callbacks.tell,
        null,
      )

    expect(enc.processInterleaved(await loopPcmAudio.getInterleavedFlacData())).toBeTruthy()
    expect(enc.finish()).not.toBeNull()

    await loopPcmAudio.compare(tmpFile.path, 24)
  })

  it('encode using stream (ogg)', async ({ flacCallbacks, temp, loopPcmAudio }) => {
    const tmpFile = await temp.createFile('encode-decode.sync-api')
    const callbacks = flacCallbacks.sync(api.Encoder, tmpFile.path, 'w+')

    const enc = new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithOggStream(
        callbacks.read,
        callbacks.write,
        callbacks.seek,
        callbacks.tell,
        null,
      )

    expect(enc.processInterleaved(await loopPcmAudio.getInterleavedFlacData())).toBeTruthy()
    expect(enc.finish()).not.toBeNull()

    await loopPcmAudio.compare(tmpFile.path, 24, true)
  })

  it('encode using file (non-ogg)', async ({ temp, loopPcmAudio }) => {
    const tmpFile = await temp.createFile('encode-decode.sync-api')
    const progressCallbackValues: unknown[] = []
    const enc = new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithFile(
        tmpFile.path,
        (...args) => progressCallbackValues.push(args),
      )

    expect(enc.processInterleaved(await loopPcmAudio.getInterleavedFlacData())).toBeTruthy()
    expect(enc.finish()).not.toBeNull()

    await loopPcmAudio.compare(tmpFile.path, 24)
    expect(progressCallbackValues).toHaveLength(41)
  })

  it('encode using file (ogg)', async ({ temp, loopPcmAudio }) => {
    const tmpFile = await temp.createFile('encode-decode.sync-api')
    const progressCallbackValues: unknown[] = []
    const enc = new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithOggFile(
        tmpFile.path,
        (...args) => progressCallbackValues.push(args),
      )

    expect(enc.processInterleaved(await loopPcmAudio.getInterleavedFlacData())).toBeTruthy()
    expect(enc.finish()).not.toBeNull()

    await loopPcmAudio.compare(tmpFile.path, 24, true)
    expect(progressCallbackValues).toHaveLength(30)
  })

  it('encode with multi-threading (non-ogg)', async ({ temp, loopPcmAudio }) => {
    const tmpFile = await temp.createFile('encode-decode.sync-api')
    const cpus = await (import('node:os').then((e) => Math.min(64, e.cpus().length)))

    const progressCallbackValues: unknown[] = []
    const enc = new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .setNumThreads(cpus)
      .buildWithFile(
        tmpFile.path,
        (...args) => progressCallbackValues.push(args),
      )

    expect(enc.numThreads).toBe(cpus)
    expect(enc.processInterleaved(await loopPcmAudio.getInterleavedFlacData())).toBeTruthy()
    expect(enc.finish()).not.toBeNull()

    await loopPcmAudio.compare(tmpFile.path, 24)
    expect(progressCallbackValues).toHaveLength(41)
  })

  it('encode using file with non-interleaved data (non-ogg)', async ({ temp, loopPcmAudio }) => {
    const tmpFile = await temp.createFile('encode-decode.sync-api')
    const progressCallbackValues: unknown[] = []
    const enc = new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithFile(
        tmpFile.path,
        (...args) => progressCallbackValues.push(args),
      )

    expect(enc.process(await loopPcmAudio.getSplitFlacData(), loopPcmAudio.totalSamples)).toBeTruthy()
    expect(enc.finish()).not.toBeNull()

    await loopPcmAudio.compare(tmpFile.path, 24)
    expect(progressCallbackValues).toHaveLength(41)
  })

  it('encoder should emit streaminfo metadata block', async ({ flacCallbacks, temp, loopPcmAudio }) => {
    const tmpFile = await temp.createFile('encode-decode.sync-api')
    let metadataBlock: metadata.AnyMetadata | null = null
    const callbacks = flacCallbacks.sync(api.Encoder, tmpFile.path, 'w')
    const enc = new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .setMetadata([new api.metadata.VorbisCommentMetadata()])
      .buildWithStream(
        callbacks.write,
        callbacks.seek,
        callbacks.tell,
        (metadata) => {
          metadataBlock = metadata
        },
      )

    expect(enc.processInterleaved(await loopPcmAudio.getInterleavedFlacData())).toBeTruthy()
    expect(enc.finish()).not.toBeNull()

    expect(metadataBlock).not.toBeNull()
    expect(metadataBlock).toBeInstanceOf(metadata.StreamInfoMetadata)
    expect(metadataBlock!.type).toBe(0)
    expect((metadataBlock! as metadata.StreamInfoMetadata).totalSamples).toStrictEqual(loopPcmAudio.totalSamples)
  })

  it('encoder process should fail if invalid buffer size is sent', async ({ temp, loopPcmAudio }) => {
    const tmpFile = await temp.createFile('encode-decode.sync-api')
    const enc = new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithFile(
        tmpFile.path,
      )

    const data = await loopPcmAudio.getSplitFlacData()
    expect(() => enc.process([data[0].subarray(4), data[1]], loopPcmAudio.totalSamples)).toThrow()
    expect(enc.finish()).not.toBeNull()
  })

  it('encoder process should fail if invalid number of channels is sent', async ({ temp, loopPcmAudio }) => {
    const tmpFile = await temp.createFile('encode-decode.sync-api')
    const enc = new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithFile(
        tmpFile.path,
      )

    const data = await loopPcmAudio.getSplitFlacData()
    expect(() => enc.process([data[0]], loopPcmAudio.totalSamples)).toThrow()
    expect(enc.finish()).not.toBeNull()
  })

  it('encoder processInterleaved should fail if invalid buffer size is sent', async ({ temp, loopPcmAudio }) => {
    const tmpFile = await temp.createFile('encode-decode.sync-api')
    const enc = new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithFile(
        tmpFile.path,
      )

    const data = await loopPcmAudio.getInterleavedFlacData()
    expect(() => enc.processInterleaved(data.subarray(4), loopPcmAudio.totalSamples)).toThrow()
    expect(enc.finish()).not.toBeNull()
  })

  it('encoder get other properties work', async ({ temp, loopPcmAudio }) => {
    const tmpFile = await temp.createFile('encode-decode.sync-api')
    const enc = new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .setVerify(true)
      .setTotalSamplesEstimate(loopPcmAudio.totalSamples)
      .setLimitMinBitrate(false)
      .buildWithFile(
        tmpFile.path,
      )

    expect(enc.verify).toBeTruthy()

    expect(enc.channels).toBe(2)
    expect(enc.bitsPerSample).toBe(24)
    expect(enc.sampleRate).toBe(44100)
    expect(enc.blocksize).toBe(4096)
    expect(enc.doMidSideStereo).toBeTruthy()
    expect(enc.looseMidSideStereo).toBeFalsy()
    expect(enc.maxLpcOrder).toBe(12)
    expect(enc.qlpCoeffPrecision).toBe(15)
    expect(enc.doQlpCoeffPrecSearch).toBeFalsy()
    expect(enc.doEscapeCoding).toBeFalsy()
    expect(enc.doExhaustiveModelSearch).toBeFalsy()
    expect(enc.minResidualPartitionOrder).toBe(0)
    expect(enc.maxResidualPartitionOrder).toBe(6)
    expect(enc.riceParameterSearchDist).toBe(0)
    expect(enc.totalSamplesEstimate).toStrictEqual(loopPcmAudio.totalSamples)
    expect(enc.limitMinBitrate).toBeFalsy()

    expect(enc.finish()).not.toBeNull()
  })

  it('encoder get other properties work (builder version)', ({ loopPcmAudio }) => {
    const enc = new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .setVerify(true)
      .setTotalSamplesEstimate(loopPcmAudio.totalSamples)
      .setLimitMinBitrate(false)

    expect(enc.getVerify()).toBeTruthy()

    expect(enc.getChannels()).toBe(2)
    expect(enc.getBitsPerSample()).toBe(24)
    expect(enc.getSampleRate()).toBe(44100)
    // NOTE: not set yet
    expect(enc.getBlocksize()).toBe(0)
    expect(enc.getDoMidSideStereo()).toBeTruthy()
    expect(enc.getLooseMidSideStereo()).toBeFalsy()
    expect(enc.getMaxLpcOrder()).toBe(12)
    // NOTE: not set yet
    expect(enc.getQlpCoeffPrecision()).toBe(0)
    expect(enc.getDoQlpCoeffPrecSearch()).toBeFalsy()
    expect(enc.getDoEscapeCoding()).toBeFalsy()
    expect(enc.getDoExhaustiveModelSearch()).toBeFalsy()
    expect(enc.getMinResidualPartitionOrder()).toBe(0)
    expect(enc.getMaxResidualPartitionOrder()).toBe(6)
    expect(enc.getRiceParameterSearchDist()).toBe(0)
    expect(enc.getTotalSamplesEstimate()).toStrictEqual(loopPcmAudio.totalSamples)
    expect(enc.getLimitMinBitrate()).toBeFalsy()
    expect(enc.getNumThreads()).toBe(1)
  })

  it('encoder should throw if built with sync but called async method', async ({ temp, loopPcmAudio }) => {
    const tmpFile = await temp.createFile('encode-decode.sync-api')
    const enc = new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithFile(
        tmpFile.path,
        null,
      )

    const data = await loopPcmAudio.getInterleavedFlacData()
    expect(() => enc.processInterleavedAsync(data)).toThrow(/This method cannot be called when Encoder has been created using synchronous method/)

    enc.finish()
  })

  it('decoder should throw if built with sync but called async method', async ({ pathForFile }) => {
    const allBuffers: Buffer[][]= []
    const dec = new api.DecoderBuilder().buildWithFile(
      pathForFile('loop.flac'),
      (_, buffers) => {
        allBuffers.push(buffers.map((b) => Buffer.from(b)))
        return 0
      },
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    expect(() => dec.processUntilEndOfMetadataAsync()).toThrow(/This method cannot be called when Decoder has been created using synchronous method/)

    dec.finish()
  })

  it('encoder builder can be reused', async ({ temp }) => {
    const tmpFile = await temp.createFile('encode-decode.sync-api')
    const enc = new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithFile(tmpFile.path, null)

    const builder = enc.finish()
    expect(builder).not.toBeNull()

    const enc2 = builder!
      .setBitsPerSample(16)
      .setChannels(1)
      .setCompressionLevel(7)
      .setSampleRate(88200)
      .buildWithFile(tmpFile.path, null)

    expect(enc2.finish()).not.toBeNull()
  })

  it('decoder builder can be reused', ({ pathForFile }) => {
    const dec = new api.DecoderBuilder()
      .buildWithFile(
        pathForFile('loop.flac'),
        () => api.Decoder.WriteStatus.CONTINUE,
        null,
        () => {},
      )

    const builder = dec.finish()
    expect(builder).not.toBeNull()

    const dec2 = builder!
      .buildWithOggFile(
        pathForFile('loop.oga'),
        () => api.Decoder.WriteStatus.CONTINUE,
        null,
        () => {},
      )

    expect(dec2.finish()).not.toBeNull()
  })
})
