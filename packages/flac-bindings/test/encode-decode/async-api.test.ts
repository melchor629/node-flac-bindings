import {
  describe,
  expect,
  it as baseTest,
} from 'vitest'
import { api } from '../../src/index.js'
import {
  flacCallbacksFixture,
  joinIntoInterleaved,
  loopPcmAudioFixture,
  tempFixture,
  audioFilesFixture,
} from '../helper/index.ts'
import type { metadata } from '../../src/api.js'

const it = baseTest
  .extend(...audioFilesFixture)
  .extend(...tempFixture)
  .extend(...loopPcmAudioFixture)
  .extend(...flacCallbacksFixture)

describe('encode & decode: async api', () => {
  it('decode using stream (non-ogg)', async ({ flacCallbacks, loopPcmAudio, pathForFile }) => {
    const callbacks = flacCallbacks.sync(api.Decoder, pathForFile('loop.flac'), 'r')
    const allBuffers: Buffer[][] = []
    const dec = await new api.DecoderBuilder().buildWithStreamAsync(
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

    await expect(dec.processUntilEndOfMetadataAsync()).resolves.toBeTruthy()
    await expect(dec.processUntilEndOfStreamAsync()).resolves.toBeTruthy()
    await expect(dec.flushAsync()).resolves.toBeTruthy()
    await expect(dec.finishAsync()).resolves.not.toBeNull()

    const [finalBuffer, samples] = joinIntoInterleaved(allBuffers)
    expect(samples).toStrictEqual(loopPcmAudio.totalSamples)
    await loopPcmAudio.compare(finalBuffer, 32)
  })

  it('decode using stream (ogg)', async ({ flacCallbacks, loopPcmAudio, pathForFile }) => {
    const callbacks = flacCallbacks.sync(api.Decoder, pathForFile('loop.oga'), 'r')
    const allBuffers: Buffer[][] = []
    const dec = await new api.DecoderBuilder().buildWithOggStreamAsync(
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

    await expect(dec.processUntilEndOfMetadataAsync()).resolves.toBeTruthy()
    await expect(dec.processUntilEndOfStreamAsync()).resolves.toBeTruthy()
    await expect(dec.flushAsync()).resolves.toBeTruthy()
    await expect(dec.finishAsync()).resolves.not.toBeNull()

    const [finalBuffer, samples] = joinIntoInterleaved(allBuffers)
    expect(samples).toStrictEqual(loopPcmAudio.totalSamples)
    await loopPcmAudio.compare(finalBuffer, 32)
  })

  it('decode with async callbacks using stream (non-ogg)', async ({ flacCallbacks, loopPcmAudio, pathForFile }) => {
    const callbacks = await flacCallbacks.async(api.Decoder, pathForFile('loop.flac'), 'r')
    const allBuffers: Buffer[][] = []
    const dec = await new api.DecoderBuilder().buildWithStreamAsync(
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

    await expect(dec.processUntilEndOfMetadataAsync()).resolves.toBeTruthy()
    await expect(dec.processUntilEndOfStreamAsync()).resolves.toBeTruthy()
    await expect(dec.flushAsync()).resolves.toBeTruthy()
    await expect(dec.finishAsync()).resolves.not.toBeNull()

    const [finalBuffer, samples] = joinIntoInterleaved(allBuffers)
    expect(samples).toStrictEqual(loopPcmAudio.totalSamples)
    await loopPcmAudio.compare(finalBuffer, 32)
  })

  it('decode with async callbacks using stream (ogg)', async ({ flacCallbacks, loopPcmAudio, pathForFile }) => {
    const callbacks = await flacCallbacks.async(api.Decoder, pathForFile('loop.oga'), 'r')
    const allBuffers: Buffer[][] = []
    const dec = await new api.DecoderBuilder().buildWithOggStreamAsync(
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

    await expect(dec.processUntilEndOfMetadataAsync()).resolves.toBeTruthy()
    await expect(dec.processUntilEndOfStreamAsync()).resolves.toBeTruthy()
    await expect(dec.flushAsync()).resolves.toBeTruthy()
    await expect(dec.finishAsync()).resolves.not.toBeNull()

    const [finalBuffer, samples] = joinIntoInterleaved(allBuffers)
    expect(samples).toStrictEqual(loopPcmAudio.totalSamples)
    await loopPcmAudio.compare(finalBuffer, 32)
  })

  it('decode using file (non-ogg)', async ({ loopPcmAudio, pathForFile }) => {
    const allBuffers: Buffer[][] = []
    const dec = await new api.DecoderBuilder().buildWithFileAsync(
      pathForFile('loop.flac'),
      (_, buffers) => {
        allBuffers.push(buffers.map((b) => Buffer.from(b)))
        return 0
      },
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    await expect(dec.processUntilEndOfMetadataAsync()).resolves.toBeTruthy()
    await expect(dec.processUntilEndOfStreamAsync()).resolves.toBeTruthy()
    await expect(dec.flushAsync()).resolves.toBeTruthy()
    await expect(dec.finishAsync()).resolves.not.toBeNull()

    const [finalBuffer, samples] = joinIntoInterleaved(allBuffers)
    expect(samples).toStrictEqual(loopPcmAudio.totalSamples)
    await loopPcmAudio.compare(finalBuffer, 32)
  })

  it('decode using file (ogg)', async ({ loopPcmAudio, pathForFile }) => {
    const allBuffers: Buffer[][] = []
    const dec = await new api.DecoderBuilder().buildWithOggFileAsync(
      pathForFile('loop.oga'),
      (_, buffers) => {
        allBuffers.push(buffers.map((b) => Buffer.from(b)))
        return 0
      },
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    await expect(dec.processUntilEndOfMetadataAsync()).resolves.toBeTruthy()
    await expect(dec.processUntilEndOfStreamAsync()).resolves.toBeTruthy()
    await expect(dec.flushAsync()).resolves.toBeTruthy()
    await expect(dec.finishAsync()).resolves.not.toBeNull()

    const [finalBuffer, samples] = joinIntoInterleaved(allBuffers)
    expect(samples).toStrictEqual(loopPcmAudio.totalSamples)
    await loopPcmAudio.compare(finalBuffer, 32)
  })

  it('decoder should be able to skip a frame', async ({ pathForFile }) => {
    const dec = await new api.DecoderBuilder().buildWithFileAsync(
      pathForFile('loop.flac'),
      () => 0,
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    await expect(dec.processUntilEndOfMetadataAsync()).resolves.toBeTruthy()
    await expect(dec.processSingleAsync()).resolves.toBeTruthy()
    await expect(dec.skipSingleFrameAsync()).resolves.toBeTruthy()
    await expect(dec.processSingleAsync()).resolves.toBeTruthy()
    await expect(dec.flushAsync()).resolves.toBeTruthy()
    await expect(dec.finishAsync()).resolves.not.toBeNull()
  })

  it('decoder should be able to seek to a sample', async ({ flacCallbacks, loopPcmAudio, pathForFile }) => {
    const callbacks = await flacCallbacks.async(api.Decoder, pathForFile('loop.flac'), 'r')
    const dec = await new api.DecoderBuilder().buildWithStreamAsync(
      callbacks.read,
      callbacks.seek,
      callbacks.tell,
      callbacks.length,
      callbacks.eof,
      () => 0,
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    await expect(dec.processUntilEndOfMetadataAsync()).resolves.toBeTruthy()
    await expect(dec.processSingleAsync()).resolves.toBeTruthy()
    await expect(dec.seekAbsoluteAsync(loopPcmAudio.totalSamples / 5)).resolves.toBeTruthy()
    await expect(dec.getDecodePositionAsync()).resolves.toBe(157036)
    await expect(dec.processSingleAsync()).resolves.toBeTruthy()
    await expect(dec.flushAsync()).resolves.toBeTruthy()
    await expect(dec.finishAsync()).resolves.not.toBeNull()
  })

  it('decoder should be able to decode one chained link', async ({ flacCallbacks, pathForFile }) => {
    const callbacks = await flacCallbacks.async(api.Decoder, pathForFile('chained.oga'), 'r')
    const dec = await new api.DecoderBuilder().setDecodeChainedStream(true).buildWithOggStreamAsync(
      callbacks.read,
      callbacks.seek,
      callbacks.tell,
      callbacks.length,
      callbacks.eof,
      () => 0,
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    expect(await dec.processUntilEndOfLinkAsync()).toBeTruthy()
    expect(dec.getState()).toBe(api.Decoder.State.END_OF_LINK)
    expect(await dec.finishLinkAsync()).toBeTruthy()
    expect(dec.getState()).toBe(api.Decoder.State.SEARCH_FOR_METADATA)
    expect(await dec.getDecodePositionAsync()).toBeNull()
    expect(await dec.finishAsync()).not.toBeNull()
  })

  it('decoder should be able to skip one chained link', async ({ flacCallbacks, pathForFile }) => {
    const callbacks = await flacCallbacks.async(api.Decoder, pathForFile('chained.oga'), 'r')
    const dec = await new api.DecoderBuilder().setDecodeChainedStream(true).buildWithOggStreamAsync(
      callbacks.read,
      callbacks.seek,
      callbacks.tell,
      callbacks.length,
      callbacks.eof,
      () => 0,
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    expect(await dec.skipSingleLinkAsync()).toBeTruthy()
    expect(dec.getState()).toBe(api.Decoder.State.SEARCH_FOR_METADATA)
    expect(await dec.getDecodePositionAsync()).toBeNull()
    expect(await dec.finishAsync()).not.toBeNull()
  })

  it('decoder should be able to count links', async ({ flacCallbacks, pathForFile }) => {
    const callbacks = await flacCallbacks.async(api.Decoder, pathForFile('chained.oga'), 'r')
    const dec = await new api.DecoderBuilder().setDecodeChainedStream(true).buildWithOggStreamAsync(
      callbacks.read,
      callbacks.seek,
      callbacks.tell,
      callbacks.length,
      callbacks.eof,
      () => 0,
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    expect(await dec.findTotalSamplesAsync()).toBe(165375 * 3)

    const links = dec.getLinkLengths()
    expect(links).toEqual([165375, 165375, 165375])
    expect(await dec.finishAsync()).not.toBeNull()
  })

  it('decoder fails counting links if are not indexed', async ({ flacCallbacks, pathForFile }) => {
    const callbacks = await flacCallbacks.async(api.Decoder, pathForFile('chained.oga'), 'r')
    const dec = await new api.DecoderBuilder().setDecodeChainedStream(true).buildWithOggStreamAsync(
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

  it('decoder should emit metadata', async ({ pathForFile }) => {
    const metadataBlocks: metadata.AnyMetadata[] = []
    const dec = await new api.DecoderBuilder().buildWithFileAsync(
      pathForFile('loop.flac'),
      () => 0,
      (metadata) => {
        metadataBlocks.push(metadata)
      },

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    await expect(dec.processSingleAsync()).resolves.toBeTruthy()
    await expect(dec.finishAsync()).resolves.not.toBeNull()

    expect(metadataBlocks).toHaveLength(1)
  })

  it('decoder can get total samples (file)', async ({ pathForFile }) => {
    const dec = await new api.DecoderBuilder()
      .setDecodeChainedStream(true)
      .buildWithOggFileAsync(
        pathForFile('chained.oga'),
        () => 0,
        null,
        (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
      )

    const totalSamples = await dec.findTotalSamplesAsync()
    expect(await dec.finishAsync()).not.toBeNull()

    expect(totalSamples).toBe(496125)
  })

  it('decoder cannot get total samples (stream)', async ({ flacCallbacks, pathForFile }) => {
    const callbacks = flacCallbacks.sync(api.Decoder, pathForFile('loop.flac'), 'r')
    const dec = await new api.DecoderBuilder()
      .buildWithStreamAsync(
        callbacks.read,
        null,
        null,
        callbacks.length,
        callbacks.eof,
        () => 0,
        null,
        (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
      )

    const totalSamples = await dec.findTotalSamplesAsync()
    expect(await dec.finishAsync()).not.toBeNull()

    expect(totalSamples).toBe(0)
  })

  it('encode using stream (non-ogg)', async ({ flacCallbacks, loopPcmAudio, temp }) => {
    const tmpFile = await temp.createFile('encode-decode.async-api')
    const callbacks = flacCallbacks.sync(api.Encoder, tmpFile.path, 'w')

    const enc = await new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithStreamAsync(
        callbacks.write,
        callbacks.seek,
        callbacks.tell,
        null,
      )

    await expect(enc.processInterleavedAsync(await loopPcmAudio.getInterleavedFlacData())).resolves.toBeTruthy()
    await expect(enc.finishAsync()).resolves.not.toBeNull()

    await loopPcmAudio.compare(tmpFile.path, 24)
  })

  it('encode using stream (ogg)', async ({ flacCallbacks, loopPcmAudio, temp }) => {
    const tmpFile = await temp.createFile('encode-decode.async-api')
    const callbacks = flacCallbacks.sync(api.Encoder, tmpFile.path, 'w+')

    const enc = await new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithOggStreamAsync(
        callbacks.read,
        callbacks.write,
        callbacks.seek,
        callbacks.tell,
        null,
      )

    await expect(enc.processInterleavedAsync(await loopPcmAudio.getInterleavedFlacData())).resolves.toBeTruthy()
    await expect(enc.finishAsync()).resolves.not.toBeNull()

    await loopPcmAudio.compare(tmpFile.path, 24, true)
  })

  it('encode with async callbacks using stream (non-ogg)', async ({ flacCallbacks, loopPcmAudio, temp }) => {
    const tmpFile = await temp.createFile('encode-decode.async-api')
    const callbacks = await flacCallbacks.async(api.Encoder, tmpFile.path, 'w')

    const enc = await new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithStreamAsync(
        callbacks.write,
        callbacks.seek,
        callbacks.tell,
        null,
      )

    await expect(enc.processInterleavedAsync(await loopPcmAudio.getInterleavedFlacData())).resolves.toBeTruthy()
    await expect(enc.finishAsync()).resolves.not.toBeNull()

    await loopPcmAudio.compare(tmpFile.path, 24)
  })

  it('encode with async callbacks using stream (ogg)', async ({ flacCallbacks, loopPcmAudio, temp }) => {
    const tmpFile = await temp.createFile('encode-decode.async-api')
    const callbacks = await flacCallbacks.async(api.Encoder, tmpFile.path, 'w+')

    const enc = await new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithOggStreamAsync(
        callbacks.read,
        callbacks.write,
        callbacks.seek,
        callbacks.tell,
        null,
      )

    await expect(enc.processInterleavedAsync(await loopPcmAudio.getInterleavedFlacData())).resolves.toBeTruthy()
    await expect(enc.finishAsync()).resolves.not.toBeNull()

    await loopPcmAudio.compare(tmpFile.path, 24, true)
  })

  it('encode using file (non-ogg)', async ({ loopPcmAudio, temp }) => {
    const tmpFile = await temp.createFile('encode-decode.async-api')
    const progressCallbackValues: unknown[] = []
    const enc = await new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithFileAsync(
        tmpFile.path,
        (...args) => void progressCallbackValues.push(args),
      )

    await expect(enc.processInterleavedAsync(await loopPcmAudio.getInterleavedFlacData())).resolves.toBeTruthy()
    await expect(enc.finishAsync()).resolves.not.toBeNull()

    await loopPcmAudio.compare(tmpFile.path, 24)
    expect(progressCallbackValues).toHaveLength(41)
  })

  it('encode using file (ogg)', async ({ loopPcmAudio, temp }) => {
    const tmpFile = await temp.createFile('encode-decode.async-api')
    const progressCallbackValues: unknown[] = []
    const enc = await new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithOggFileAsync(
        tmpFile.path,
        (...args) => void progressCallbackValues.push(args),
      )

    await expect(enc.processInterleavedAsync(await loopPcmAudio.getInterleavedFlacData())).resolves.toBeTruthy()
    await expect(enc.finishAsync()).resolves.not.toBeNull()

    await loopPcmAudio.compare(tmpFile.path, 24, true)
    expect(progressCallbackValues).toHaveLength(30)
  })

  it('encode with multi-threading (ogg)', async ({ loopPcmAudio, temp }) => {
    const tmpFile = await temp.createFile('encode-decode.async-api')
    const cpus = await (import('node:os').then((e) => Math.min(64, e.cpus().length)))

    const progressCallbackValues: unknown[] = []
    const enc = await new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .setNumThreads(cpus)
      .buildWithOggFileAsync(
        tmpFile.path,
        (...args) => void progressCallbackValues.push(args),
      )

    expect(enc.numThreads).toBe(cpus)
    await expect(enc.processInterleavedAsync(await loopPcmAudio.getInterleavedFlacData())).resolves.toBeTruthy()
    await expect(enc.finishAsync()).resolves.not.toBeNull()

    await loopPcmAudio.compare(tmpFile.path, 24, true)
    expect(progressCallbackValues).toHaveLength(30)
  })

  it('encode using file with non-interleaved data (non-ogg)', async ({ loopPcmAudio, temp }) => {
    const tmpFile = await temp.createFile('encode-decode.async-api')
    const progressCallbackValues: unknown[] = []
    const enc = await new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithFileAsync(
        tmpFile.path,
        (...args) => void progressCallbackValues.push(args),
      )

    await expect(enc.processAsync(await loopPcmAudio.getSplitFlacData(), loopPcmAudio.totalSamples)).resolves.toBeTruthy()
    await expect(enc.finishAsync()).resolves.not.toBeNull()

    await loopPcmAudio.compare(tmpFile.path, 24)
    expect(progressCallbackValues).toHaveLength(41)
  })

  it('encoder should emit streaminfo metadata block', async ({ flacCallbacks, loopPcmAudio, temp }) => {
    let metadataBlock: metadata.AnyMetadata | null = null
    const tmpFile = await temp.createFile('encode-decode.async-api')
    const callbacks = flacCallbacks.sync(api.Encoder, tmpFile.path, 'w')
    const enc = await new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithStreamAsync(
        callbacks.write,
        callbacks.seek,
        callbacks.tell,
        (metadata) => {
          metadataBlock = metadata
        },
      )

    await expect(enc.processInterleavedAsync(await loopPcmAudio.getInterleavedFlacData())).resolves.toBeTruthy()
    await expect(enc.finishAsync()).resolves.not.toBeNull()

    expect(metadataBlock).not.toBeNull()
    expect(metadataBlock!.type).toBe(0)
    expect((metadataBlock! as metadata.StreamInfoMetadata).totalSamples).toStrictEqual(loopPcmAudio.totalSamples)
  })

  it('encoder should throw if another async method is running', async ({ loopPcmAudio, temp }) => {
    const tmpFile = await temp.createFile('encode-decode.async-api')
    const enc = await new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithFileAsync(
        tmpFile.path,
        null,
      )

    const promise = enc.processInterleavedAsync(await loopPcmAudio.getInterleavedFlacData())

    await expect(async () => enc.processInterleavedAsync(await loopPcmAudio.getInterleavedFlacData())).rejects.toThrow(/There is still an operation running/)

    await promise
    await enc.finishAsync()
  })

  it('encoder should throw if built with async but called sync method', async ({ loopPcmAudio, temp }) => {
    const tmpFile = await temp.createFile('encode-decode.async-api')
    const enc = await new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithFileAsync(
        tmpFile.path,
        null,
      )

    await expect(async () => enc.processInterleaved(await loopPcmAudio.getInterleavedFlacData())).rejects.toThrow(/This method cannot be called when Encoder has been created using asynchronous method/)

    await enc.finishAsync()
  })

  it('decoder should throw if another async method is running', async ({ pathForFile }) => {
    const allBuffers: Buffer[][] = []
    const dec = await new api.DecoderBuilder().buildWithFileAsync(
      pathForFile('loop.flac'),
      (_, buffers) => {
        allBuffers.push(buffers.map((b) => Buffer.from(b)))
        return 0
      },
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    const e = await dec.processUntilEndOfMetadataAsync()
    expect(e).toBeTruthy()

    const promise = dec.processSingleAsync()
    expect(() => dec.processSingleAsync()).toThrow(/There is still an operation running/)

    await promise
    const f = await dec.processUntilEndOfStreamAsync()
    expect(f).toBeTruthy()
    await dec.finishAsync()
  })

  it('decoder should throw if built with async but called sync method', async ({ pathForFile }) => {
    const allBuffers: Buffer[][] = []
    const dec = await new api.DecoderBuilder().buildWithFileAsync(
      pathForFile('loop.flac'),
      (_, buffers) => {
        allBuffers.push(buffers.map((b) => Buffer.from(b)))
        return 0
      },
      null,

      (errorCode) => console.error(api.Decoder.ErrorStatusString[errorCode], errorCode),
    )

    expect(() => dec.processUntilEndOfMetadata()).toThrow(/This method cannot be called when Decoder has been created using asynchronous method/)

    await dec.finishAsync()
  })

  it('encoder builder can be reused', async ({ temp }) => {
    const tmpFile = await temp.createFile('encode-decode.async-api')
    const enc = await new api.EncoderBuilder()
      .setBitsPerSample(24)
      .setChannels(2)
      .setCompressionLevel(9)
      .setSampleRate(44100)
      .buildWithFileAsync(tmpFile.path, null)

    const builder = await enc.finishAsync()
    expect(builder).not.toBeNull()

    const enc2 = await builder!
      .setBitsPerSample(16)
      .setChannels(1)
      .setCompressionLevel(7)
      .setSampleRate(88200)
      .buildWithFileAsync(tmpFile.path, null)

    await expect(enc2.finishAsync()).resolves.not.toBeNull()
  })

  it('decoder builder can be reused', async ({ pathForFile }) => {
    const dec = await new api.DecoderBuilder()
      .buildWithFileAsync(
        pathForFile('loop.flac'),
        () => api.Decoder.WriteStatus.CONTINUE,
        null,
        () => {},
      )

    const builder = await dec.finishAsync()
    expect(builder).not.toBeNull()

    const dec2 = await builder!
      .buildWithOggFileAsync(
        pathForFile('loop.oga'),
        () => api.Decoder.WriteStatus.CONTINUE,
        null,
        () => {},
      )

    await expect(dec2.finishAsync()).resolves.not.toBeNull()
  })
})
