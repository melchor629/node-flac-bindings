import { fns } from '../../src/api.js'

/**
 * Joins into interleaved
 * @param arrayOfArrayOfBuffers Array of array of buffers
 * @param bytesPerSample Number of bytes per sample (default 4)
 */
const joinIntoInterleaved = (arrayOfArrayOfBuffers: Buffer[][], bytesPerSample = 4) => {
  const joinedBuffers = []
  let totalProcessedSamples = 0
  for (const buffers of arrayOfArrayOfBuffers) {
    const samples = buffers[0].length / bytesPerSample
    const buffer = fns.zipAudio({ buffers, samples })
    joinedBuffers.push(buffer)
    totalProcessedSamples += samples
  }

  return [
    Buffer.concat(joinedBuffers),
    totalProcessedSamples,
  ] as const
}

export default joinIntoInterleaved
