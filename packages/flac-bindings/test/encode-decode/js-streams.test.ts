import events from 'node:events'
import fs from 'node:fs'
import { describe, expect, it as baseTest } from 'vitest'
import { metadata } from '#/api.js'
import type { DecoderFormat } from '#/decoder/index.js'
import { FileDecoder, FileEncoder, StreamDecoder, StreamEncoder } from '#/index.js'
import { gc, loopPcmAudioFixture, tempFixture, audioFilesFixture } from '../helper/index.ts'

const it = baseTest
  .extend(...audioFilesFixture)
  .extend(...tempFixture)
  .extend(...loopPcmAudioFixture)

describe('encode & decode: js streams', () => {
  describe('stream', () => {
    it('encode/decode using stream (non-ogg)', async ({ loopPcmAudio, pathForFile, temp }) => {
      const tmpFile = await temp.createFile('encode-decode.js-streams')
      const dec = new StreamDecoder({ outputAs32: false })
      const enc = new StreamEncoder({
        samplerate: 44100,
        channels: 2,
        bitsPerSample: 24,
        compressionLevel: 9,
        inputAs32: false,
      })
      const input = fs.createReadStream(pathForFile('loop.flac'))
      const output = fs.createWriteStream(tmpFile.path)

      input.pipe(dec)
      dec.pipe(enc)
      enc.pipe(output)
      await events.once(output, 'close')

      expect((await fs.promises.stat(tmpFile.path)).size).toBeGreaterThan(660 * 1000)
      expect(dec.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      expect(enc.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(tmpFile.path, 24)
    })

    it('encode/decode using stream (ogg)', async ({ loopPcmAudio, pathForFile, temp }) => {
      const tmpFile = await temp.createFile('encode-decode.js-streams')
      const dec = new StreamDecoder({ outputAs32: false, isOggStream: true })
      const enc = new StreamEncoder({
        samplerate: 44100,
        channels: 2,
        bitsPerSample: 24,
        compressionLevel: 9,
        inputAs32: false,
        isOggStream: true,
      })
      const input = fs.createReadStream(pathForFile('loop.oga'))
      const output = fs.createWriteStream(tmpFile.path)

      input.pipe(dec)
      dec.pipe(enc)
      enc.pipe(output)
      await events.once(output, 'close')

      expect((await fs.promises.stat(tmpFile.path)).size).toBeGreaterThan(660 * 1000)
      expect(dec.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      expect(enc.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(tmpFile.path, 24, true)
    })

    it('decode using stream and file-bit output', async ({ loopPcmAudio, pathForFile }) => {
      const input = fs.createReadStream(pathForFile('loop.flac'))
      const dec = new StreamDecoder({ outputAs32: false })
      const chunks: Buffer[] = []

      input.pipe(dec)
      dec.on('data', (chunk: Buffer) => chunks.push(chunk))
      await events.once(dec, 'end')

      const raw = Buffer.concat(chunks)
      expect(raw).toHaveLength(loopPcmAudio.totalSamples * 3 * 2)
      expect(dec.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(raw, 24)
    })

    it('decode using stream and 32-bit output', async ({ loopPcmAudio, pathForFile }) => {
      const input = fs.createReadStream(pathForFile('loop.flac'))
      const dec = new StreamDecoder({ outputAs32: true })
      const chunks: Buffer[] = []

      input.pipe(dec)
      dec.on('data', (chunk: Buffer) => chunks.push(chunk))
      await events.once(dec, 'end')

      const raw = Buffer.concat(chunks)
      expect(raw).toHaveLength(loopPcmAudio.totalSamples * 4 * 2)
      expect(dec.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(raw, 32)
    })

    it('decode using stream (ogg)', async ({ loopPcmAudio, pathForFile }) => {
      const input = fs.createReadStream(pathForFile('loop.oga'))
      const dec = new StreamDecoder({ outputAs32: false, isOggStream: true })
      const chunks: Buffer[] = []

      input.pipe(dec)
      dec.on('data', (chunk: Buffer) => chunks.push(chunk))
      await events.once(dec, 'end')

      const raw = Buffer.concat(chunks)
      expect(raw).toHaveLength(loopPcmAudio.totalSamples * 3 * 2)
      expect(dec.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(raw, 24)
    })

    it('decode using stream (chained ogg)', async ({ loopPcmAudio, pathForFile }) => {
      const input = fs.createReadStream(pathForFile('chained.oga'))
      const dec = new StreamDecoder({ outputAs32: false, isOggStream: true, isChainedStream: true })
      const chunks: Buffer[] = []
      let endLinks = 0
      let metadata = 0
      const okData = await loopPcmAudio.getRawData()

      input.pipe(dec)
      dec.on('data', (chunk: Buffer) => chunks.push(chunk))
      dec.on('end-link', () => {
        endLinks += 1
      })
      dec.on('metadata', () => {
        metadata += 1
      })
      await events.once(dec, 'end')

      const raw = Buffer.concat(chunks)
      expect(raw).toHaveLength(loopPcmAudio.totalSamples * 3 * 2 * 3)
      expect(dec.processedSamples).toStrictEqual(loopPcmAudio.totalSamples * 3)
      expect(endLinks).toBe(2)
      expect(metadata).toBe(3)
      await loopPcmAudio.compare(raw.subarray(0, okData.byteLength), 24)
      await loopPcmAudio.compare(raw.subarray(okData.byteLength, okData.byteLength * 2), 24)
      await loopPcmAudio.compare(raw.subarray(okData.byteLength * 2), 24)
    })

    it('encode using stream and file-bit input', async ({ loopPcmAudio, temp }) => {
      const tmpFile = await temp.createFile('encode-decode.js-streams')
      const output = fs.createWriteStream(tmpFile.path)
      const enc = new StreamEncoder({
        samplerate: 44100,
        channels: 2,
        bitsPerSample: 24,
        inputAs32: false,
      })
      const raw = await loopPcmAudio.getRawData()

      enc.pipe(output)
      enc.end(raw)
      await events.once(output, 'close')

      expect((await fs.promises.stat(tmpFile.path)).size).toBeGreaterThan(660 * 1000)
      expect(enc.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(tmpFile.path, 24)
    })

    it('encode using stream and 32-bit input', async ({ loopPcmAudio, temp }) => {
      const tmpFile = await temp.createFile('encode-decode.js-streams')
      const output = fs.createWriteStream(tmpFile.path)
      const enc = new StreamEncoder({
        samplerate: 44100,
        channels: 2,
        bitsPerSample: 24,
        inputAs32: true,
      })
      const raw = await loopPcmAudio.getRawData()
      const chunkazo = Buffer.allocUnsafe(loopPcmAudio.totalSamples * 4 * 2)
      for (let i = 0; i < loopPcmAudio.totalSamples * 2; i += 1) {
        chunkazo.writeInt32LE(raw.readIntLE(i * 3, 3), i * 4)
      }

      enc.pipe(output)
      enc.end(chunkazo)
      await events.once(output, 'close')

      expect((await fs.promises.stat(tmpFile.path)).size).toBeGreaterThan(660 * 1000)
      expect(enc.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(tmpFile.path, 24)
    })

    it('encode using stream (ogg)', async ({ loopPcmAudio, temp }) => {
      const tmpFile = await temp.createFile('encode-decode.js-streams')
      const output = fs.createWriteStream(tmpFile.path)
      const enc = new StreamEncoder({
        samplerate: 44100,
        channels: 2,
        bitsPerSample: 24,
        inputAs32: false,
        isOggStream: true,
      })
      const raw = await loopPcmAudio.getRawData()

      enc.pipe(output)
      enc.end(raw)
      await events.once(output, 'close')

      expect((await fs.promises.stat(tmpFile.path)).size).toBeGreaterThan(660 * 1000)
      expect(enc.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(tmpFile.path, 24, true)
    })

    it('stream decoder should read properties', async ({ loopPcmAudio, pathForFile }) => {
      const input = fs.createReadStream(pathForFile('loop.flac'))
      const dec = new StreamDecoder({ outputAs32: true })

      input.pipe(dec)
      await events.once(dec, 'data')

      expect(dec.getBitsPerSample()).toBe(24)
      expect(dec.getChannels()).toBe(2)
      expect(dec.getChannelAssignment()).toBe(3)
      expect(dec.getTotalSamples()).toStrictEqual(loopPcmAudio.totalSamples)
      expect(dec.getSampleRate()).toBe(44100)

      dec.on('data', () => undefined)
      await events.once(dec, 'end')

      expect(dec.getProgress()).toStrictEqual({
        position: loopPcmAudio.totalSamples,
        totalSamples: loopPcmAudio.totalSamples,
        percentage: 1,
        totalSeconds: loopPcmAudio.totalSamples / 44100,
        currentSeconds: loopPcmAudio.totalSamples / 44100,
      })
    })

    it('stream decoder should emit format', async ({ loopPcmAudio, pathForFile }) => {
      const input = fs.createReadStream(pathForFile('loop.flac'))
      const dec = new StreamDecoder({ outputAs32: true })
      let format = null

      dec.on('format', (fmt: DecoderFormat) => {
        format = fmt
      })
      input.pipe(dec)
      dec.on('data', () => undefined)
      await events.once(dec, 'end')

      expect(format).not.toBeNull()
      expect(format).toStrictEqual({
        channels: 2,
        bitDepth: 24,
        bitsPerSample: 24,
        is32bit: true,
        sampleRate: 44100,
        totalSamples: loopPcmAudio.totalSamples,
      })
    })

    it('stream decoder should emit metadata when required', async ({ pathForFile }) => {
      const input = fs.createReadStream(pathForFile('loop.flac'))
      const dec = new StreamDecoder({ outputAs32: true, metadata: true })
      const metadataBlocks: metadata.AnyMetadata[] = []

      dec.on('metadata', (metadata: metadata.AnyMetadata) => metadataBlocks.push(metadata))
      input.pipe(dec)
      dec.on('data', () => undefined)
      await events.once(dec, 'end')

      expect(metadataBlocks).not.toBeEmpty()
      expect(metadataBlocks).toHaveLength(4)
    })

    it('stream decoder should emit specific metadata when required', async ({ pathForFile }) => {
      const input = fs.createReadStream(pathForFile('loop.flac'))
      const dec = new StreamDecoder({ outputAs32: true, metadata: [0] })
      const metadataBlocks: metadata.AnyMetadata[] = []

      dec.on('metadata', (metadata: metadata.AnyMetadata) => metadataBlocks.push(metadata))
      input.pipe(dec)
      dec.on('data', () => undefined)
      await events.once(dec, 'end')

      expect(metadataBlocks).not.toBeEmpty()
      expect(metadataBlocks).toHaveLength(1)
    })

    it('encode using ogg (stream)', async ({ loopPcmAudio, pathForFile, temp }) => {
      const tmpFile = await temp.createFile('encode-decode.js-streams')
      const dec = new StreamDecoder({ outputAs32: false })
      const enc = new StreamEncoder({
        isOggStream: true,
        oggSerialNumber: 0x123456,
        samplerate: 44100,
        channels: 2,
        bitsPerSample: 24,
        inputAs32: false,
      })
      const input = fs.createReadStream(pathForFile('loop.flac'))
      const output = fs.createWriteStream(tmpFile.path)

      input.pipe(dec)
      dec.pipe(enc)
      enc.pipe(output)
      await events.once(output, 'close')

      expect((await fs.promises.stat(tmpFile.path)).size).toBeGreaterThan(660 * 1000)
      expect(dec.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      expect(enc.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(tmpFile.path, 24, true)
    })

    it('encoder options should not throw exception', async () => {
      const enc = new StreamEncoder({
        bitsPerSample: 16,
        channels: 2,
        samplerate: 48000,
        apodization: 'tukey(0.5);partial_tukey(2);punchout_tukey(3)',
        blocksize: 1024,
        doExhaustiveModelSearch: false,
        doMidSideStereo: true,
        doQlpCoeffPrecSearch: false,
        looseMidSideStereo: false,
        maxLpcOrder: 12,
        maxResidualPartitionOrder: 6,
        minResidualPartitionOrder: 0,
        qlpCoeffPrecision: 0,
        totalSamplesEstimate: 48000,
        metadata: [],
        numThreads: true,
      })

      await expect(
        (async () => {
          enc.write(Buffer.alloc(1000 * 2 * 2))
          enc.end()
          enc.on('data', () => undefined)
          await events.once(enc, 'end')
        })(),
      ).resolves.not.toThrow()
    })

    it('encoder with no data does not write anything', async () => {
      const enc = new StreamEncoder({
        channels: 2,
        samplerate: 48000,
        bitsPerSample: 16,
      })

      await new Promise((resolve) => {
        enc.end(resolve)
      })

      expect(enc.processedSamples).toBe(0)
    })

    it('decoder with no data does not write anything', async () => {
      const dec = new StreamDecoder()

      await new Promise((resolve) => {
        dec.end(resolve)
      })

      expect(dec.processedSamples).toBe(0)
    })
  })

  describe('file', () => {
    it('encode/decode using file (non-ogg)', async ({ loopPcmAudio, pathForFile, temp }) => {
      const tmpFile = await temp.createFile('encode-decode.js-streams')
      const dec = new FileDecoder({ file: pathForFile('loop.flac'), outputAs32: false })
      const enc = new FileEncoder({
        file: tmpFile.path,
        samplerate: 44100,
        channels: 2,
        bitsPerSample: 24,
        inputAs32: false,
      })

      dec.pipe(enc)
      await events.once(enc, 'finish')

      expect((await fs.promises.stat(tmpFile.path)).size).toBeGreaterThan(660 * 1000)
      expect(dec.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      expect(enc.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(tmpFile.path, 24)
    })

    it('encode/decode using file (ogg)', async ({ loopPcmAudio, pathForFile, temp }) => {
      const tmpFile = await temp.createFile('encode-decode.js-streams')
      const dec = new FileDecoder({
        file: pathForFile('loop.oga'),
        outputAs32: false,
        isOggStream: true,
      })
      const enc = new FileEncoder({
        file: tmpFile.path,
        samplerate: 44100,
        channels: 2,
        bitsPerSample: 24,
        inputAs32: false,
        isOggStream: true,
      })

      dec.pipe(enc)
      await events.once(enc, 'finish')

      expect((await fs.promises.stat(tmpFile.path)).size).toBeGreaterThan(660 * 1000)
      expect(dec.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      expect(enc.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(tmpFile.path, 24, true)
    })

    it('encode/decode using 32 bit integers', async ({ loopPcmAudio, pathForFile, temp }) => {
      const tmpFile = await temp.createFile('encode-decode.js-streams')
      const dec = new FileDecoder({ file: pathForFile('loop.flac'), outputAs32: true })
      const enc = new FileEncoder({
        file: tmpFile.path,
        samplerate: 44100,
        channels: 2,
        bitsPerSample: 24,
        inputAs32: true,
      })

      dec.pipe(enc)
      await events.once(enc, 'finish')

      expect((await fs.promises.stat(tmpFile.path)).size).toBeGreaterThan(660 * 1000)
      expect(dec.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      expect(enc.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(tmpFile.path, 24)
    })

    it('decode using file and file-bit output', async ({ loopPcmAudio, pathForFile }) => {
      const dec = new FileDecoder({ outputAs32: false, file: pathForFile('loop.flac') })
      const chunks: Buffer[] = []

      dec.on('data', (chunk: Buffer) => chunks.push(chunk))
      await events.once(dec, 'end')

      const raw = Buffer.concat(chunks)
      expect(raw).toHaveLength(loopPcmAudio.totalSamples * 3 * 2)
      expect(dec.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(raw, 24)
    })

    it('decode using file and 32-bit output', async ({ loopPcmAudio, pathForFile }) => {
      const dec = new FileDecoder({ outputAs32: true, file: pathForFile('loop.flac') })
      const chunks: Buffer[] = []

      dec.on('data', (chunk: Buffer) => chunks.push(chunk))
      await events.once(dec, 'end')

      const raw = Buffer.concat(chunks)
      expect(raw).toHaveLength(loopPcmAudio.totalSamples * 4 * 2)
      expect(dec.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(raw, 32)
    })

    it('decode using file (ogg)', async ({ loopPcmAudio, pathForFile }) => {
      const dec = new FileDecoder({
        outputAs32: false,
        file: pathForFile('loop.oga'),
        isOggStream: true,
      })
      const chunks: Buffer[] = []

      dec.on('data', (chunk: Buffer) => chunks.push(chunk))
      await events.once(dec, 'end')

      const raw = Buffer.concat(chunks)
      expect(raw).toHaveLength(loopPcmAudio.totalSamples * 3 * 2)
      expect(dec.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(raw, 24)
    })

    it('decode using file (chained ogg)', async ({ loopPcmAudio, pathForFile }) => {
      const dec = new FileDecoder({
        outputAs32: false,
        file: pathForFile('chained.oga'),
        isOggStream: true,
        isChainedStream: true,
      })
      const chunks: Buffer[] = []
      let endLinks = 0
      let metadata = 0
      const okData = await loopPcmAudio.getRawData()

      dec.on('data', (chunk: Buffer) => chunks.push(chunk))
      dec.on('end-link', () => {
        endLinks += 1
      })
      dec.on('metadata', () => {
        metadata += 1
      })
      await events.once(dec, 'end')

      const raw = Buffer.concat(chunks)
      expect(raw).toHaveLength(loopPcmAudio.totalSamples * 3 * 2 * 3)
      expect(dec.processedSamples).toStrictEqual(loopPcmAudio.totalSamples * 3)
      expect(endLinks).toBe(2)
      expect(metadata).toBe(3)
      await loopPcmAudio.compare(raw.subarray(0, okData.byteLength), 24)
      await loopPcmAudio.compare(raw.subarray(okData.byteLength, okData.byteLength * 2), 24)
      await loopPcmAudio.compare(raw.subarray(okData.byteLength * 2), 24)
    })

    it('encode using file and 24-bit input', async ({ loopPcmAudio, temp }) => {
      const tmpFile = await temp.createFile('encode-decode.js-streams')
      const file = tmpFile.path
      const enc = new FileEncoder({
        samplerate: 44100,
        channels: 2,
        bitsPerSample: 24,
        inputAs32: false,
        file,
      })
      const raw = await loopPcmAudio.getRawData()

      enc.end(raw)
      await events.once(enc, 'finish')

      expect((await fs.promises.stat(tmpFile.path)).size).toBeGreaterThan(660 * 1000)
      expect(enc.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(tmpFile.path, 24)
    })

    it('encode using file and 32-bit input', async ({ loopPcmAudio, temp }) => {
      const tmpFile = await temp.createFile('encode-decode.js-streams')
      const file = tmpFile.path
      const enc = new FileEncoder({
        samplerate: 44100,
        channels: 2,
        bitsPerSample: 24,
        inputAs32: true,
        file,
      })
      const chunkazo = await loopPcmAudio.getInterleavedFlacData()

      enc.end(chunkazo)
      await events.once(enc, 'finish')

      expect((await fs.promises.stat(tmpFile.path)).size).toBeGreaterThan(660 * 1000)
      expect(enc.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(tmpFile.path, 24)
    })

    it('encode using file (ogg)', async ({ loopPcmAudio, temp }) => {
      const tmpFile = await temp.createFile('encode-decode.js-streams')
      const file = tmpFile.path
      const enc = new FileEncoder({
        samplerate: 44100,
        channels: 2,
        bitsPerSample: 24,
        inputAs32: false,
        file,
        isOggStream: true,
      })
      const raw = await loopPcmAudio.getRawData()

      enc.end(raw)
      await events.once(enc, 'finish')

      expect((await fs.promises.stat(tmpFile.path)).size).toBeGreaterThan(660 * 1000)
      expect(enc.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(tmpFile.path, 24, true)
    })

    it('file decoder should read properties', async ({ loopPcmAudio, pathForFile }) => {
      const dec = new FileDecoder({ outputAs32: true, file: pathForFile('loop.flac') })

      await events.once(dec, 'data')

      expect(dec.getBitsPerSample()).toBe(24)
      expect(dec.getChannels()).toBe(2)
      expect(dec.getChannelAssignment()).toBe(3)
      expect(dec.getTotalSamples()).toStrictEqual(loopPcmAudio.totalSamples)
      expect(dec.getSampleRate()).toBe(44100)

      dec.on('data', () => undefined)
      await events.once(dec, 'end')

      expect(dec.getProgress()).toStrictEqual({
        position: loopPcmAudio.totalSamples,
        totalSamples: loopPcmAudio.totalSamples,
        percentage: 1,
        totalSeconds: loopPcmAudio.totalSamples / 44100,
        currentSeconds: loopPcmAudio.totalSamples / 44100,
      })
    })

    it('file decoder should emit format', async ({ loopPcmAudio, pathForFile }) => {
      const dec = new FileDecoder({ outputAs32: true, file: pathForFile('loop.flac') })
      let format = null

      dec.on('format', (fmt: DecoderFormat) => {
        format = fmt
      })
      dec.on('data', () => undefined)
      await events.once(dec, 'end')

      expect(format).not.toBeNull()
      expect(format).toStrictEqual({
        channels: 2,
        bitDepth: 24,
        bitsPerSample: 24,
        is32bit: true,
        sampleRate: 44100,
        totalSamples: loopPcmAudio.totalSamples,
      })
    })

    it('file decoder should emit metadata when required', async ({ pathForFile }) => {
      const dec = new FileDecoder({
        outputAs32: true,
        metadata: true,
        file: pathForFile('loop.flac'),
      })
      const metadataBlocks: metadata.AnyMetadata[] = []

      dec.on('metadata', (metadata: metadata.AnyMetadata) => metadataBlocks.push(metadata))
      dec.on('data', () => undefined)
      await events.once(dec, 'end')

      expect(metadataBlocks).not.toBeEmpty()
      expect(metadataBlocks).toHaveLength(4)
    })

    it('file decoder should fail if file does not exist', async ({ pathForFile }) => {
      const dec = new FileDecoder({ file: pathForFile('does not exist.flac') })

      await expect(() => events.once(dec, 'data')).rejects.toThrow(
        'Decoder initialization failed: ERROR_OPENING_FILE',
      )
    })

    it('file encoder should fail if file cannot write', async ({ pathForFile }) => {
      const enc = new FileEncoder({
        file: pathForFile('does/not/exist.flac'),
        channels: 1,
        bitsPerSample: 16,
        samplerate: 44100,
        totalSamplesEstimate: 44100,
      })

      enc.write(Buffer.alloc(1000 * 2))
      await expect(() => events.once(enc, 'data')).rejects.toThrow(
        'Encoder initialization failed: ENCODER_ERROR',
      )

      // ENCODER_ERROR means that the error is described in getState()
      expect(enc.getState()).toBe(6) // IO_ERROR
    })

    it('encode using ogg (file)', async ({ loopPcmAudio, pathForFile, temp }) => {
      const tmpFile = await temp.createFile('encode-decode.js-streams')
      const dec = new FileDecoder({ file: pathForFile('loop.flac'), outputAs32: false })
      const enc = new FileEncoder({
        file: tmpFile.path,
        isOggStream: true,
        oggSerialNumber: 0x6543321,
        samplerate: 44100,
        channels: 2,
        bitsPerSample: 24,
        inputAs32: false,
      })

      dec.pipe(enc)
      await events.once(enc, 'finish')

      expect((await fs.promises.stat(tmpFile.path)).size).toBeGreaterThan(660 * 1000)
      expect(dec.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      expect(enc.processedSamples).toStrictEqual(loopPcmAudio.totalSamples)
      await loopPcmAudio.compare(tmpFile.path, 24, true)
    })

    it('encoder with no data does not write anything', async ({ temp }) => {
      const tmpFile = await temp.createFile('encode-decode.js-streams')
      const enc = new FileEncoder({
        file: tmpFile.path,
        channels: 2,
        samplerate: 48000,
        bitsPerSample: 16,
      })

      await new Promise((resolve) => {
        enc.end(resolve)
      })

      expect(enc.processedSamples).toBe(0)
    })

    it('encoder without file throws', () => {
      expect(() => new FileEncoder({ file: null! })).toThrow(/No file/)
    })

    it('decoder without file throws', () => {
      expect(() => new FileDecoder({ file: null! })).toThrow(/No file/)
    })
  })

  it('gc should work', () => {
    expect(gc).not.toThrow()
  })
})
