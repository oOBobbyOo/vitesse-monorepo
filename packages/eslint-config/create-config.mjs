import antfu from '@antfu/eslint-config'

export function createConfig(options) {
  return antfu({
    type: 'lib',
    typescript: true,
    formatters: true,
    css: true,
    ...options,
  })
}
