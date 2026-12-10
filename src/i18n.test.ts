import { describe, expect, it } from 'vitest'
import { resources } from './i18n'

type LocaleTree = { [key: string]: unknown }

const flatten = (tree: LocaleTree, prefix = ''): string[] =>
  Object.entries(tree).flatMap(([key, value]) =>
    value !== null && typeof value === 'object' && !Array.isArray(value)
      ? flatten(value as LocaleTree, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  )

describe('locale parity', () => {
  const english = new Set(flatten(resources.en.translation))

  for (const [locale, contents] of Object.entries(resources)) {
    it(`${locale} defines the same keys as English`, () => {
      const keys = flatten(contents.translation)
      const missing = [...english].filter((key) => !keys.includes(key))
      const extra = keys.filter((key) => !english.has(key))
      expect({ locale, missing, extra }).toEqual({
        locale,
        missing: [],
        extra: [],
      })
    })
  }
})
