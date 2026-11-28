import { describe, it, expect } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { LanguageProvider } from '../../../src/i18n/context'
import { Footer } from '../../../src/components/layout/Footer'
import type { Language } from '../../../src/i18n/types'

const FORM_URL = 'https://forms.gle/wMN5xPJVoUjnuo81A'
const REPO_URL = 'https://github.com/fesyukijp/agent_random_picker'

function renderFooter(lang: Language): Document {
  const html = renderToStaticMarkup(
    createElement(LanguageProvider, {
      initialLanguage: lang,
      children: createElement(Footer),
    }),
  )
  return new DOMParser().parseFromString(html, 'text/html')
}

describe('Footer links', () => {
  it.each([
    [
      'ja',
      'バグ報告・要望（新しいタブで開く）',
      'GitHub のリポジトリ（新しいタブで開く）',
    ],
    [
      'en',
      'Bug reports & feedback (opens in new tab)',
      'GitHub repository (opens in new tab)',
    ],
  ] as const)(
    '%s: バグ報告は Google フォーム、GitHub はリポジトリを新しいタブで開く',
    (lang, bugLabel, ghLabel) => {
      const doc = renderFooter(lang)

      const bug = doc.querySelector(`a[href="${FORM_URL}"]`)
      expect(bug?.getAttribute('target')).toBe('_blank')
      expect(bug?.getAttribute('rel')).toBe('noopener noreferrer')
      expect(bug?.getAttribute('aria-label')).toBe(bugLabel)

      const gh = doc.querySelector(`a[href="${REPO_URL}"]`)
      expect(gh?.getAttribute('target')).toBe('_blank')
      expect(gh?.getAttribute('rel')).toBe('noopener noreferrer')
      expect(gh?.getAttribute('aria-label')).toBe(ghLabel)
      expect(gh?.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true')
    },
  )

  it.each([
    [
      'ja',
      '本サイトはアクセス解析のために Google アナリティクスを使い、クッキーで利用状況を集めています。',
      'https://policies.google.com/technologies/partner-sites?hl=ja',
      'Google によるデータの使われ方（新しいタブで開く）',
    ],
    [
      'en',
      'This site uses Google Analytics, which uses cookies to collect usage data.',
      'https://policies.google.com/technologies/partner-sites?hl=en',
      'How Google uses data (opens in new tab)',
    ],
  ] as const)(
    '%s: アクセス解析の一文と Google のポリシーへのリンクを新しいタブで開く',
    (lang, notice, policyUrl, policyLabel) => {
      const doc = renderFooter(lang)

      const policy = doc.querySelector(`a[href="${policyUrl}"]`)
      expect(policy?.closest('p')?.textContent).toContain(notice)
      expect(policy?.getAttribute('target')).toBe('_blank')
      expect(policy?.getAttribute('rel')).toBe('noopener noreferrer')
      expect(policy?.getAttribute('aria-label')).toBe(policyLabel)
    },
  )
})
