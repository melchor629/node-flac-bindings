import v8 from 'node:v8'
import vm from 'node:vm'

const gc = () => {
  v8.setFlagsFromString('--expose_gc')
  const fn = vm.runInNewContext('gc') as () => void
  return fn()
}

export default gc
