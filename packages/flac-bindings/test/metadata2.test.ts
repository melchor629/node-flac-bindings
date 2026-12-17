import fs from 'node:fs/promises'
import { describe, expect, it as baseTest } from 'vitest'
import { Chain, Iterator, format, metadata } from '#/api.js'
import { gc, flacCallbacksFixture, tagFilesFixture, tempFixture } from './helper/index.ts'

const it = baseTest
  .extend(...tagFilesFixture)
  .extend(...tempFixture)
  .extend(...flacCallbacksFixture)

describe('chain & Iterator', () => {
  describe('read', () => {
    it('throws if the first argument is not a Metadata', () => {
      expect(() => new Chain().read({} as never)).toThrow()
    })

    it('throws if the first argument is not a Metadata (ogg version)', () => {
      expect(() => new Chain().readOgg(1 as never)).toThrow()
    })

    it('returns false if the file does not exist', async ({ pathForFile }) => {
      const filePath = pathForFile('el.flac')
      const ch = new Chain()

      expect(() => ch.read(filePath)).toThrow()

      await expect(() => fs.access(filePath)).rejects.toThrow(/^ENOENT: no such file or directory/)
    })

    it('returns true if the file exists', async ({ pathForFile }) => {
      const filePath = pathForFile('no.flac')
      const ch = new Chain()

      ch.read(filePath)

      expect(ch.status()).toStrictEqual(Chain.Status.OK)
      await fs.access(filePath)
    })
  })

  describe('readAsync', () => {
    it('throws if the first argument is not a string', () => {
      expect(() => new Chain().readAsync({} as never)).toThrow(/Expected .+? to be string/)
    })

    it('throws if the first argument is not a string (ogg version)', () => {
      expect(() => new Chain().readOggAsync(1 as never)).toThrow(/Expected .+? to be string/)
    })

    it('throws if the file does not exist', async ({ pathForFile }) => {
      const filePath = pathForFile('el.flac')
      const ch = new Chain()

      await expect(() => ch.readAsync(filePath)).rejects.toThrow(
        /Chain operation failed: ERROR_OPENING_FILE/,
      )

      await expect(() => fs.access(filePath)).rejects.toThrow(/^ENOENT: no such file or directory/)
    })

    it('returns true if the file exists', async ({ pathForFile }) => {
      const filePath = pathForFile('no.flac')
      const ch = new Chain()

      await ch.readAsync(filePath)

      expect(ch.status()).toStrictEqual(Chain.Status.OK)
      await fs.access(filePath)
    })
  })

  describe('readWithCallbacks', () => {
    it('throws if the first argument is not an object', () => {
      expect(() => new Chain().readWithCallbacks(7 as never)).toThrow(/Expected .+? to be object/)
    })

    it('throws if the first argument is not an object (ogg version)', () => {
      expect(() => new Chain().readOggWithCallbacks(7 as never)).toThrow(
        /Expected .+? to be object/,
      )
    })

    it('throws if the lacks callbacks (flac version)', async () => {
      await expect(() => new Chain().readWithCallbacks({} as never)).rejects.toThrow(
        /Chain operation failed: INVALID_CALLBACKS/,
      )
    })

    it('throws if the lacks callbacks (ogg version)', async () => {
      await expect(() => new Chain().readOggWithCallbacks({} as never)).rejects.toThrow(
        /Chain operation failed: INVALID_CALLBACKS/,
      )
    })

    it('returns works if the file can be read', async ({ flacCallbacks, pathForFile }) => {
      const callbacks = await flacCallbacks.flacio(pathForFile('vc-cs.flac'), 'r')
      const chain = new Chain()
      await expect(chain.readWithCallbacks(callbacks)).resolves.not.toThrow()
    })

    it('throws if the file cannot be read', async () => {
      const chain = new Chain()
      await expect(() =>
        chain.readWithCallbacks({
          read: () => 0,
          seek: () => -1,
          tell: () => BigInt(0),
          close: () => 0,
        }),
      ).rejects.toThrow(/Chain operation failed: SEEK_ERROR/)
    })
  })

  describe('iterator', () => {
    it('createIterator() returns an iterator and iterates over the blocks correctly', ({
      pathForFile,
    }) => {
      const filePath = pathForFile('vc-p.flac')
      const ch = new Chain()

      ch.read(filePath)

      const si = ch.createIterator()
      const i = si[Symbol.iterator]()

      let m = i.next()
      expect(m.done).toBeFalsy()
      expect(m.value!.type).toStrictEqual(format.MetadataType.STREAMINFO)

      m = i.next()
      expect(m.done).toBeFalsy()
      expect(m.value!.type).toStrictEqual(format.MetadataType.APPLICATION)

      m = i.next()
      expect(m.done).toBeFalsy()
      expect(m.value!.type).toStrictEqual(format.MetadataType.PICTURE)

      m = i.next()
      expect(m.done).toBeFalsy()
      expect(m.value!.type).toStrictEqual(format.MetadataType.PADDING)

      m = i.next()
      expect(m.done).toBeFalsy()
      expect(m.value!.type).toStrictEqual(format.MetadataType.VORBIS_COMMENT)

      m = i.next()
      expect(m.done).toBeTruthy()
    })

    it('new Iterator() creates an iterator from the chain and iterates over the blocks correctly', ({
      pathForFile,
    }) => {
      const filePath = pathForFile('vc-p.flac')
      const ch = new Chain()
      const si = new Iterator()

      ch.read(filePath)

      si.init(ch)
      const i = si[Symbol.iterator]()

      let m = i.next()
      expect(m.done).toBeFalsy()
      expect(m.value!.type).toStrictEqual(format.MetadataType.STREAMINFO)

      m = i.next()
      expect(m.done).toBeFalsy()
      expect(m.value!.type).toStrictEqual(format.MetadataType.APPLICATION)

      m = i.next()
      expect(m.done).toBeFalsy()
      expect(m.value!.type).toStrictEqual(format.MetadataType.PICTURE)

      m = i.next()
      expect(m.done).toBeFalsy()
      expect(m.value!.type).toStrictEqual(format.MetadataType.PADDING)

      m = i.next()
      expect(m.done).toBeFalsy()
      expect(m.value!.type).toStrictEqual(format.MetadataType.VORBIS_COMMENT)

      m = i.next()
      expect(m.done).toBeTruthy()
    })
  })

  describe('iterator and get*', () => {
    it('should iterate forwards and get info about them correctly', ({ pathForFile }) => {
      const filePath = pathForFile('vc-p.flac')
      const ch = new Chain()

      ch.read(filePath)

      const si = ch.createIterator()
      expect(si.getBlockType()).toStrictEqual(format.MetadataType.STREAMINFO)
      expect(si.getBlock() instanceof metadata.StreamInfoMetadata).toBeTruthy()

      expect(si.next()).toBeTruthy()
      expect(si.getBlockType()).toStrictEqual(format.MetadataType.APPLICATION)
      expect(si.getBlock() instanceof metadata.ApplicationMetadata).toBeTruthy()

      expect(si.next()).toBeTruthy()
      expect(si.getBlockType()).toStrictEqual(format.MetadataType.PICTURE)
      expect(si.getBlock() instanceof metadata.PictureMetadata).toBeTruthy()

      expect(si.next()).toBeTruthy()
      expect(si.getBlockType()).toStrictEqual(format.MetadataType.PADDING)
      expect(si.getBlock() instanceof metadata.PaddingMetadata).toBeTruthy()

      expect(si.next()).toBeTruthy()
      expect(si.getBlockType()).toStrictEqual(format.MetadataType.VORBIS_COMMENT)
      expect(si.getBlock() instanceof metadata.VorbisCommentMetadata).toBeTruthy()

      expect(si.next()).toBeFalsy()
    })

    it('should iterate backwards and get info about them correctly', ({ pathForFile }) => {
      const filePath = pathForFile('vc-p.flac')
      const ch = new Chain()

      ch.read(filePath)

      const si = ch.createIterator()

      while (si.next());

      expect(si.getBlockType()).toStrictEqual(format.MetadataType.VORBIS_COMMENT)
      expect(si.getBlock() instanceof metadata.VorbisCommentMetadata).toBeTruthy()
      expect(si.prev()).toBeTruthy()

      expect(si.getBlockType()).toStrictEqual(format.MetadataType.PADDING)
      expect(si.getBlock() instanceof metadata.PaddingMetadata).toBeTruthy()
      expect(si.prev()).toBeTruthy()

      expect(si.getBlockType()).toStrictEqual(format.MetadataType.PICTURE)
      expect(si.getBlock() instanceof metadata.PictureMetadata).toBeTruthy()
      expect(si.prev()).toBeTruthy()

      expect(si.getBlockType()).toStrictEqual(format.MetadataType.APPLICATION)
      expect(si.getBlock() instanceof metadata.ApplicationMetadata).toBeTruthy()
      expect(si.prev()).toBeTruthy()

      expect(si.getBlockType()).toStrictEqual(format.MetadataType.STREAMINFO)
      expect(si.getBlock() instanceof metadata.StreamInfoMetadata).toBeTruthy()
      expect(si.prev()).toBeFalsy()
    })
  })

  describe('sortPadding', () => {
    it('should move padding to the end', ({ pathForFile }) => {
      const filePath = pathForFile('vc-p.flac')
      const ch = new Chain()

      ch.read(filePath)

      ch.sortPadding()

      expect(Array.from(ch.createIterator()).map((i) => i.type)).toStrictEqual([
        format.MetadataType.STREAMINFO,
        format.MetadataType.APPLICATION,
        format.MetadataType.PICTURE,
        format.MetadataType.VORBIS_COMMENT,
        format.MetadataType.PADDING,
      ])
    })
  })

  describe('mergePadding', () => {
    it('should merge adjacent padding blocks', ({ pathForFile }) => {
      const filePath = pathForFile('vc-p.flac')
      const ch = new Chain()

      ch.read(filePath)

      const si = ch.createIterator()

      while (si.next());
      si.insertBlockBefore(new metadata.PaddingMetadata(100))

      expect(Array.from(ch.createIterator()).map((i) => i.type)).toStrictEqual([
        format.MetadataType.STREAMINFO,
        format.MetadataType.APPLICATION,
        format.MetadataType.PICTURE,
        format.MetadataType.PADDING,
        format.MetadataType.PADDING,
        format.MetadataType.VORBIS_COMMENT,
      ])

      ch.mergePadding()

      expect(Array.from(ch.createIterator()).map((i) => i.type)).toStrictEqual([
        format.MetadataType.STREAMINFO,
        format.MetadataType.APPLICATION,
        format.MetadataType.PICTURE,
        format.MetadataType.PADDING,
        format.MetadataType.VORBIS_COMMENT,
      ])
    })
  })

  describe('modify', () => {
    it('setBlock() throws if the first argument is not a Metadata', () => {
      expect(() => new Iterator().setBlock({} as never)).toThrow()
    })

    it('insertBlockAfter() throws if the first argument is not a Metadata', () => {
      expect(() => new Iterator().insertBlockAfter({} as never)).toThrow()
    })

    it('insertBlockBefore() throws if the first argument is not a Metadata', () => {
      expect(() => new Iterator().insertBlockBefore({} as never)).toThrow()
    })

    it('replace StreamInfo block should not replace it', ({ pathForFile }) => {
      const filePath = pathForFile('vc-cs.flac')
      const ch = new Chain()

      ch.read(filePath)

      expect(ch.createIterator().setBlock(new metadata.PaddingMetadata())).toBeFalsy()
      expect(Array.from(ch.createIterator()).map((i) => i.type)).toStrictEqual([
        format.MetadataType.STREAMINFO,
        format.MetadataType.SEEKTABLE,
        format.MetadataType.VORBIS_COMMENT,
        format.MetadataType.CUESHEET,
      ])
    })

    it('replace any other block block should replace it', ({ pathForFile }) => {
      const filePath = pathForFile('vc-cs.flac')
      const ch = new Chain()

      ch.read(filePath)

      const si = ch.createIterator()
      expect(si.next()).toBeTruthy()
      expect(si.next()).toBeTruthy()
      expect(si.setBlock(new metadata.PaddingMetadata())).toBeTruthy()
      expect(si.getBlockType()).toStrictEqual(format.MetadataType.PADDING)
      expect(Array.from(ch.createIterator()).map((i) => i.type)).toStrictEqual([
        format.MetadataType.STREAMINFO,
        format.MetadataType.SEEKTABLE,
        format.MetadataType.PADDING,
        format.MetadataType.CUESHEET,
      ])
    })

    it('delete StreamInfo block should not delete it', ({ pathForFile }) => {
      const filePath = pathForFile('vc-cs.flac')
      const ch = new Chain()

      ch.read(filePath)

      expect(ch.createIterator().deleteBlock()).toBeFalsy()
      expect(Array.from(ch.createIterator()).map((i) => i.type)).toStrictEqual([
        format.MetadataType.STREAMINFO,
        format.MetadataType.SEEKTABLE,
        format.MetadataType.VORBIS_COMMENT,
        format.MetadataType.CUESHEET,
      ])
    })

    it('delete any other block block should replace it', ({ pathForFile }) => {
      const filePath = pathForFile('vc-cs.flac')
      const ch = new Chain()

      ch.read(filePath)

      const si = ch.createIterator()
      expect(si.next()).toBeTruthy()
      expect(si.next()).toBeTruthy()
      expect(si.deleteBlock(true)).toBeTruthy()
      expect(si.getBlockType()).toStrictEqual(format.MetadataType.SEEKTABLE)
      expect(Array.from(ch.createIterator()).map((i) => i.type)).toStrictEqual([
        format.MetadataType.STREAMINFO,
        format.MetadataType.SEEKTABLE,
        format.MetadataType.PADDING,
        format.MetadataType.CUESHEET,
      ])
    })

    it('insert before a StreamInfo block should not insert it', ({ pathForFile }) => {
      const filePath = pathForFile('vc-cs.flac')
      const ch = new Chain()

      ch.read(filePath)

      expect(ch.createIterator().insertBlockBefore(new metadata.ApplicationMetadata())).toBeFalsy()
      expect(Array.from(ch.createIterator()).map((i) => i.type)).toStrictEqual([
        format.MetadataType.STREAMINFO,
        format.MetadataType.SEEKTABLE,
        format.MetadataType.VORBIS_COMMENT,
        format.MetadataType.CUESHEET,
      ])
    })

    it('insert before any other block block should insert it', ({ pathForFile }) => {
      const filePath = pathForFile('vc-cs.flac')
      const ch = new Chain()

      ch.read(filePath)

      const si = ch.createIterator()
      expect(si.next()).toBeTruthy()
      expect(si.next()).toBeTruthy()
      expect(si.insertBlockBefore(new metadata.ApplicationMetadata())).toBeTruthy()
      expect(si.getBlockType()).toStrictEqual(format.MetadataType.APPLICATION)
      expect(Array.from(ch.createIterator()).map((i) => i.type)).toStrictEqual([
        format.MetadataType.STREAMINFO,
        format.MetadataType.SEEKTABLE,
        format.MetadataType.APPLICATION,
        format.MetadataType.VORBIS_COMMENT,
        format.MetadataType.CUESHEET,
      ])
    })

    it('insert after any other block block should insert it', ({ pathForFile }) => {
      const filePath = pathForFile('vc-cs.flac')
      const ch = new Chain()

      ch.read(filePath)

      const si = ch.createIterator()
      expect(si.next()).toBeTruthy()
      expect(si.next()).toBeTruthy()
      expect(si.insertBlockAfter(new metadata.ApplicationMetadata())).toBeTruthy()
      expect(si.getBlockType()).toStrictEqual(format.MetadataType.APPLICATION)
      expect(Array.from(ch.createIterator()).map((i) => i.type)).toStrictEqual([
        format.MetadataType.STREAMINFO,
        format.MetadataType.SEEKTABLE,
        format.MetadataType.VORBIS_COMMENT,
        format.MetadataType.APPLICATION,
        format.MetadataType.CUESHEET,
      ])
    })
  })

  describe('write', () => {
    it('modify the blocks and write should modify the file correctly (sync)', async ({ temp }) => {
      const tmpFile = await temp.createFileFromFile('no.flac')
      const ch = new Chain()
      ch.read(tmpFile.path)
      const si = ch.createIterator()

      const vc = new metadata.VorbisCommentMetadata()
      vc.vendorString = 'flac-bindings 2.0.0'
      expect(si.insertBlockAfter(vc)).toBeTruthy()

      expect(si.insertBlockAfter(new metadata.PaddingMetadata(50))).toBeTruthy()
      expect(si.insertBlockAfter(new metadata.ApplicationMetadata())).toBeTruthy()
      expect(si.next()).toBeTruthy()

      ch.write(false)

      expect(Array.from(ch.createIterator()).map((i) => i.type)).toStrictEqual([
        format.MetadataType.STREAMINFO,
        format.MetadataType.VORBIS_COMMENT,
        format.MetadataType.PADDING,
        format.MetadataType.APPLICATION,
        format.MetadataType.PADDING,
      ])
    })

    it('modify the blocks and write should modify the file correctly (async)', async ({ temp }) => {
      const tmpFile = await temp.createFileFromFile('no.flac')
      const ch = new Chain()
      await ch.readAsync(tmpFile.path)
      const si = ch.createIterator()

      const vc = new metadata.VorbisCommentMetadata()
      vc.vendorString = 'flac-bindings 2.0.0'
      expect(si.insertBlockAfter(vc)).toBeTruthy()

      expect(si.insertBlockAfter(new metadata.PaddingMetadata(50))).toBeTruthy()
      expect(si.insertBlockAfter(new metadata.ApplicationMetadata())).toBeTruthy()
      expect(si.next()).toBeTruthy()

      await ch.writeAsync(false)

      expect(Array.from(ch.createIterator()).map((i) => i.type)).toStrictEqual([
        format.MetadataType.STREAMINFO,
        format.MetadataType.VORBIS_COMMENT,
        format.MetadataType.PADDING,
        format.MetadataType.APPLICATION,
        format.MetadataType.PADDING,
      ])
    })

    it('modify the blocks and write should modify the file correctly (callbacks)', async ({
      flacCallbacks,
      temp,
    }) => {
      const tmpFile = await temp.createFileFromFile('no.flac')
      const readCallbacks = await flacCallbacks.flacio(tmpFile.path, 'r')
      const ch = new Chain()
      await ch.readWithCallbacks(readCallbacks)
      const si = ch.createIterator()

      const vc = new metadata.VorbisCommentMetadata()
      vc.vendorString = 'flac-bindings 2.0.0'
      expect(si.insertBlockAfter(vc)).toBeTruthy()

      expect(si.insertBlockAfter(new metadata.PaddingMetadata(50))).toBeTruthy()
      expect(si.insertBlockAfter(new metadata.ApplicationMetadata())).toBeTruthy()
      expect(si.next()).toBeTruthy()

      const writeCallbacks = await flacCallbacks.flacio(tmpFile.path, 'r+')
      expect(ch.checkIfTempFileIsNeeded()).toBeFalsy()
      await ch.writeWithCallbacks(writeCallbacks)

      expect(Array.from(ch.createIterator()).map((i) => i.type)).toStrictEqual([
        format.MetadataType.STREAMINFO,
        format.MetadataType.VORBIS_COMMENT,
        format.MetadataType.PADDING,
        format.MetadataType.APPLICATION,
        format.MetadataType.PADDING,
      ])
    })

    it('modify the blocks and write should modify the file correctly (callbacks + tempfile)', async ({
      flacCallbacks,
      temp,
    }) => {
      const tmpFile = await temp.createFileFromFile('no.flac')
      const readCallbacks = await flacCallbacks.flacio(tmpFile.path, 'r')
      const ch = new Chain()
      await ch.readWithCallbacks(readCallbacks)
      const si = ch.createIterator()

      const vc = new metadata.VorbisCommentMetadata()
      vc.vendorString = 'flac-bindings 2.0.0'
      expect(si.insertBlockAfter(vc)).toBeTruthy()

      expect(si.insertBlockAfter(new metadata.PaddingMetadata(50))).toBeTruthy()
      expect(si.insertBlockAfter(new metadata.ApplicationMetadata())).toBeTruthy()
      expect(si.next()).toBeTruthy()

      const tmpFile2 = await temp.createFile('metadata2.chain-iterator')
      const writeCallbacks = await flacCallbacks.flacio(tmpFile.path, 'r+')
      const writeCallbacks2 = await flacCallbacks.flacio(tmpFile2.path, 'r+')
      expect(ch.checkIfTempFileIsNeeded(false)).toBeTruthy()
      await ch.writeWithCallbacksAndTempFile(false, writeCallbacks, writeCallbacks2)

      expect(Array.from(ch.createIterator()).map((i) => i.type)).toStrictEqual([
        format.MetadataType.STREAMINFO,
        format.MetadataType.VORBIS_COMMENT,
        format.MetadataType.PADDING,
        format.MetadataType.APPLICATION,
        format.MetadataType.PADDING,
      ])
    })

    it('modify the blocks and write should modify the file correctly (sync + new file)', async ({
      temp,
    }) => {
      const tmpFile = await temp.createFileFromFile('no.flac')
      const tmpFile2 = await temp.createFile('metadata2.chain-iterator-new')

      const ch = new Chain()
      ch.read(tmpFile.path)
      const si = ch.createIterator()

      const vc = new metadata.VorbisCommentMetadata()
      vc.vendorString = 'flac-bindings 2.0.0'
      expect(si.insertBlockAfter(vc)).toBeTruthy()

      expect(si.insertBlockAfter(new metadata.PaddingMetadata(50))).toBeTruthy()
      expect(si.insertBlockAfter(new metadata.ApplicationMetadata())).toBeTruthy()
      expect(si.next()).toBeTruthy()

      ch.writeNewFile(tmpFile2.path, false)

      const ch2 = new Chain()
      ch2.read(tmpFile2.path)
      expect(Array.from(ch.createIterator()).map((i) => i.type)).toStrictEqual([
        format.MetadataType.STREAMINFO,
        format.MetadataType.VORBIS_COMMENT,
        format.MetadataType.PADDING,
        format.MetadataType.APPLICATION,
        format.MetadataType.PADDING,
      ])
    })

    it('modify the blocks and write should modify the file correctly (async + new file)', async ({
      temp,
    }) => {
      const tmpFile = await temp.createFileFromFile('no.flac')
      const tmpFile2 = await temp.createFile('metadata2.chain-iterator-new')

      const ch = new Chain()
      ch.read(tmpFile.path)
      const si = ch.createIterator()

      const vc = new metadata.VorbisCommentMetadata()
      vc.vendorString = 'flac-bindings 2.0.0'
      expect(si.insertBlockAfter(vc)).toBeTruthy()

      expect(si.insertBlockAfter(new metadata.PaddingMetadata(50))).toBeTruthy()
      expect(si.insertBlockAfter(new metadata.ApplicationMetadata())).toBeTruthy()
      expect(si.next()).toBeTruthy()

      await ch.writeNewFileAsync(tmpFile2.path, false)

      const ch2 = new Chain()
      ch2.read(tmpFile2.path)
      expect(Array.from(ch.createIterator()).map((i) => i.type)).toStrictEqual([
        format.MetadataType.STREAMINFO,
        format.MetadataType.VORBIS_COMMENT,
        format.MetadataType.PADDING,
        format.MetadataType.APPLICATION,
        format.MetadataType.PADDING,
      ])
    })
  })

  describe('other', () => {
    it('checkIfTempFileIsNeeded() should work', async ({ pathForFile }) => {
      const filePath = pathForFile('vc-cs.flac')
      const ch = new Chain()
      await ch.readAsync(filePath)

      expect(ch.checkIfTempFileIsNeeded()).toBeFalsy()
    })
  })

  describe('gc', () => {
    it('gc should work', () => {
      expect(gc).not.toThrow()
    })
  })
})
