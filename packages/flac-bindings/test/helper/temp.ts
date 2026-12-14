import { mkdtempSync } from 'node:fs'
import { copyFile, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import type { TestContext } from 'vitest'
import pathForFile from './path-for-file'

const tempFixture = async ({}: object, { onCleanup }: { onCleanup: (fn: () => Promise<void>) => void }) => {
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
    createFileFromAudio: async (fileName: string) => {
      const path = join(tmpDirPath, fileName)
      await copyFile(pathForFile.audio(fileName), path)
      return { path }
    },
    createFileFromTags: async (fileName: string) => {
      const path = join(tmpDirPath, fileName)
      await copyFile(pathForFile.tags(fileName), path)
      return { path }
    },
  })
}

export default tempFixture
