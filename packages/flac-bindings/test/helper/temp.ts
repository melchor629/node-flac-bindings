import { copyFile, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import type { audioFilesFixture, tagFilesFixture } from './path-for-file'
import { makeFixture } from './fixture'

const tempFixture = makeFixture<[
  typeof audioFilesFixture | typeof tagFilesFixture
]>()(
  'temp',
  async ({ pathForFile }, { onCleanup }) => {
    const tmpDirPathPrefix = join(tmpdir(), 'flac-bindings.')
    const tmpDirPath = await mkdtemp(tmpDirPathPrefix)

    onCleanup(() => rm(tmpDirPath, { recursive: true }))

    return Object.freeze({
      path: tmpDirPath,
      createFile: async (fileName: string) => {
        const path = join(tmpDirPath, fileName)
        await writeFile(path, Buffer.alloc(0))
        return { path }
      },
      createFileFromFile: async (fileName: string) => {
        const path = join(tmpDirPath, fileName)
        await copyFile(pathForFile(fileName), path)
        return { path }
      },
    })
  }
)

export default tempFixture
