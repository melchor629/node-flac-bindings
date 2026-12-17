import melchor629Config from '@melchor629/oxlint-config'

export default melchor629Config({
  ts: true,
  env: {
    node: true,
  },
  additional: {
    overrides: [
      {
        files: ['test/**'],
        // plugins: ['vitest'],
      },
      {
        files: ['test/helper/**'],
        rules: {
          'no-empty-pattern': 'off',
        },
      },
    ],
  },
})
