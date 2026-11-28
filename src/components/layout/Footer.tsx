import { useTranslation } from '../../i18n/useTranslation'
import { GitHubIcon } from '../icons/GitHubIcon'

// ページロード時（モジュール初期化時）に1回だけ評価される。
// 同一タブを年をまたいで開き続けた場合は古い年が表示されるが、リロードで更新される。
const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useTranslation()
  const currentYear = CURRENT_YEAR
  return (
    <footer
      aria-label={t('footer.ariaLabel')}
      className="bg-bg-surface border-t border-border"
    >
      <p className="max-w-7xl mx-auto px-4 pt-4 text-xs text-text-muted text-center sm:text-left">
        {t('footer.disclaimer')}
      </p>
      <p className="max-w-7xl mx-auto px-4 pt-2 text-xs text-text-muted text-center sm:text-left">
        {t('footer.analytics')}{' '}
        <a
          href={t('footer.analyticsUrl')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('footer.analyticsLinkAriaLabel')}
          className="underline hover:text-text-primary transition-colors"
        >
          {t('footer.analyticsLink')}
        </a>
      </p>
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
        <span className="text-xs text-text-muted">
          {t('footer.copyright', { year: currentYear })}
        </span>
        <div className="flex items-center gap-4 text-xs text-text-muted">
          <a
            href="https://forms.gle/wMN5xPJVoUjnuo81A"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('footer.bugReportAriaLabel')}
            className="hover:text-text-primary transition-colors"
          >
            {t('footer.bugReport')}
          </a>
          <a
            href="https://x.com/randompicker_vl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('footer.twitterAriaLabel')}
            className="hover:text-text-primary transition-colors"
          >
            {t('footer.twitter')}
          </a>
          <a
            href="https://github.com/fesyukijp/agent_random_picker"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('footer.githubAriaLabel')}
            className="hover:text-text-primary transition-colors"
          >
            <GitHubIcon />
          </a>
        </div>
      </div>
    </footer>
  )
}
