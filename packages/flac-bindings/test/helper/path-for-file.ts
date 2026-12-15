import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { makeFixture } from './fixture'

const dataPath = join(dirname(fileURLToPath(new URL(import.meta.url))), '..', 'data')

/**
 * Gets the the absolute path to the requested file or folder
 * @param type Type of test data file
 * @param file path splitted in args
 */
const pathForFile = (type: 'audio' | 'tags', ...file: string[]) => join(dataPath, type, ...file)

/**
 * Gets the absolute path to the request path from the audio data folder
 * @param file path to the file
 */
pathForFile.audio = (...file: string[]) => pathForFile('audio', ...file)

/**
 * Gets the absolute path to the request path from the tags data folder
 * @param file path to the file
 */
pathForFile.tags = (...file: string[]) => pathForFile('tags', ...file)

export { pathForFile }

export const filesFixture = makeFixture('worker')(
  'files',
  () => pathForFile,
)

export const audioFilesFixture = makeFixture('worker')(
  'pathForFile',
  () => pathForFile.audio,
)

export const tagFilesFixture = makeFixture('worker')(
  'pathForFile',
  () => pathForFile.tags,
)
