import process from 'node:process'
import { fileURLToPath } from 'node:url'

/**
 * @param {string} script
 * @returns {Array<string>}
 */
export default (script) => (
  process.argv
    .filter((a) => a !== process.argv0)
    .filter((a) => a !== fileURLToPath(script))
    .filter((a) => a !== process.execPath)
)
