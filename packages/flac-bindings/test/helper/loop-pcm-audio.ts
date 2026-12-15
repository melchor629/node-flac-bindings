import { readFile } from 'node:fs/promises'
import { fns } from '../../src/api.js'
import { comparePCM, getPCMData } from './compare-pcm.js'
import { pathForFile } from './path-for-file.js'
import { makeFixture } from './fixture.js'

const totalSamples = 992250 / 3 / 2

const loopPcmAudioFixture = makeFixture('worker')(
  'loopPcmAudio',
  () => {
    let okData: Buffer | null = null
    let encData: Buffer | null = null
    let encDataAlt: ReadonlyArray<Buffer> | null = null
    const loopPcmAudio = Object.freeze({
      totalSamples,
      /**
       * Reads the loop file and extracts the raw PCM data. If the contents
       * are already read, it returns the result directly.
       */
      async getRawData() {
        okData ??= getPCMData(await readFile(pathForFile.audio('loop.wav')))
        return okData
      },
      /**
       * Converts the raw PCM data into flac compatible interleaved data.
       * That is 32-bit interleaved.
       */
      async getInterleavedFlacData() {
        encData ??= fns.convertSampleFormat({
          buffer: await loopPcmAudio.getRawData(),
          inBps: 3,
        })
        return encData
      },
      /**
       * Converts the raw PCM data into flac compatible split data.
       * That is 32-bit one buffer per channel.
       */
      async getSplitFlacData() {
        encDataAlt ??= Object.freeze(fns.unzipAudio({
          buffer: await loopPcmAudio.getRawData(),
          inBps: 3,
          channels: 2,
        }))
        return encDataAlt
      },
      /**
       * Compares the given output file or PCM data with the base raw data.
       * Throws if different.
       * @param flacFile PCM or path to a flac file.
       * @param bitsPerSample Bits per sample of the audio
       * @param ogg If a path is specified, tells if the flac file is ogg.
       */
      async compare(flacFile: string | Buffer, bitsPerSample = 32, ogg = false) {
        comparePCM(await loopPcmAudio.getRawData(), flacFile, bitsPerSample, ogg)
      },
    })
    return loopPcmAudio
  },
)

export default loopPcmAudioFixture
