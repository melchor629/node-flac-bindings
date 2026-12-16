import fs from 'node:fs'
import type {
  IOCallbacks,
  Decoder,
  Encoder,
} from '#/api.js'
import { makeFixture } from './fixture'
import type { FileHandle } from 'node:fs/promises'

type Flags = 'r' | 'r+' | 'w' | 'w+'

const flacCallbacksFixture = makeFixture()(
  'flacCallbacks',
  ({}, { onCleanup }) => {
    const syncFds: number[] = []
    const asyncFds: FileHandle[] = []

    onCleanup(async () => {
      syncFds.forEach(fs.closeSync)
      await Promise.all(asyncFds.map((fd) => fd.close()))
    })

    return Object.freeze({
      sync: (Class: typeof Decoder | typeof Encoder, path: string, flags: Flags = 'w+') => {
        const fd = fs.openSync(path, flags)
        syncFds.push(fd)
        let position = 0
        const read = (buffer: Buffer) => {
          const bytes = fs.readSync(fd, buffer, 0, buffer.length, position)
          if (position !== null) {
            position += bytes
          }

          if (bytes === 0) {
            return { bytes: 0, returnValue: Class.ReadStatus.END_OF_STREAM }
          }

          return { bytes, returnValue: Class.ReadStatus.CONTINUE }
        }

        const write = (buffer: Buffer) => {
          const bytes = fs.writeSync(fd, buffer, 0, buffer.length, position)
          if (position !== null) {
            position += bytes
          }

          return 'CONTINUE' in Class.WriteStatus ? Class.WriteStatus.CONTINUE : Class.WriteStatus.OK
        }

        const seek = (offset: number | bigint) => {
          position = Number(offset)
          return 'CONTINUE' in Class.SeekStatus ? Class.SeekStatus.CONTINUE : Class.SeekStatus.OK
        }

        const tell = () => {
          if (position !== null) {
            return {
              offset: position,
              returnValue: 'CONTINUE' in Class.TellStatus ? Class.TellStatus.CONTINUE : Class.TellStatus.OK,
            }
          }

          return { offset: 0, returnValue: Class.TellStatus.UNSUPPORTED }
        }

        const length = () => ({ returnValue: 0 as const, length: fs.fstatSync(fd).size })

        const eof = () => (position !== null ? length().length <= position : false)

        const close = () => fs.closeSync(fd)

        return {
          read,
          write,
          seek,
          tell,
          length,
          eof,
          close,
        }
      },
      async: async (Class: typeof Decoder | typeof Encoder, path: string, flags: Flags = 'w+') => {
        const fh = await fs.promises.open(path, flags)
        asyncFds.push(fh)
        let position = 0
        const read = async (buffer: Buffer) => {
          const { bytesRead: bytes } = await fh.read(buffer, 0, buffer.length, position)
          if (position !== null) {
            position += bytes
          }

          if (bytes === 0) {
            return { bytes: 0, returnValue: Class.ReadStatus.END_OF_STREAM }
          }

          return { bytes, returnValue: Class.ReadStatus.CONTINUE }
        }

        const write = async (buffer: Buffer) => {
          const { bytesWritten: bytes } = await fh.write(buffer, 0, buffer.length, position)
          if (position !== null) {
            position += bytes
          }

          return 'CONTINUE' in Class.WriteStatus ? Class.WriteStatus.CONTINUE : Class.WriteStatus.OK
        }

        const seek = (offset: number | bigint) => {
          position = Number(offset)
          return 'CONTINUE' in Class.SeekStatus ? Class.SeekStatus.CONTINUE : Class.SeekStatus.OK
        }

        const tell = () => {
          if (position !== null) {
            return {
              offset: position,
              returnValue: 'CONTINUE' in Class.TellStatus ? Class.TellStatus.CONTINUE : Class.TellStatus.OK,
            }
          }

          return { offset: 0, returnValue: Class.TellStatus.UNSUPPORTED }
        }

        const length = async () => ({ length: (await fh.stat()).size, returnValue: 0 as const })

        const eof = async () => (position !== null ? (await length()).length <= position : false)

        const close = () => fh.close()

        return {
          read,
          write,
          seek,
          tell,
          length,
          eof,
          close,
        }
      },
      flacio: async (path: string, flags: Flags = 'w+') => {
        const fh = await fs.promises.open(path, flags)
        asyncFds.push(fh)
        let position = 0
        const read = async (buffer: Buffer, sizeOfItem: number, numberOfItems: number) => {
          const { bytesRead } = await fh.read(buffer, 0, sizeOfItem * numberOfItems, position)
          position += bytesRead
          return bytesRead / sizeOfItem
        }

        const write = async (buffer: Buffer, sizeOfItem: number, numberOfItems: number) => {
          const { bytesWritten } = await fh.write(buffer, 0, sizeOfItem * numberOfItems, position)
          position += bytesWritten
          return bytesWritten / sizeOfItem
        }

        const length = async () => (await fh.stat()).size

        const seek = async (offset: number | bigint, whence: 'set' | 'cur' | 'end') => {
          switch (whence) {
            case 'set':
              position = Number(offset)
              break
            case 'cur':
              position += Number(offset)
              break
            case 'end':
              position = await length() + Number(offset)
              break
            default:
              return -1 as const
          }
          return 0 as const
        }

        const tell = () => position

        const eof = async () => (position !== null ? await length() <= position : false)

        const close = async () => {
          await fh.close()
          return 0 as const
        }

        return {
          read,
          write,
          seek,
          tell,
          // length,
          eof,
          close,
        } satisfies IOCallbacks
      }
    })
  }
)

export default flacCallbacksFixture
