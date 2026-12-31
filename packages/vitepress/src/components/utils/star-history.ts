import { VIP_STAR_HISTORY_DEFAULT_REPOS } from '../constants/open-source.constant'

const STAR_HISTORY_API = 'https://api.star-history.com/svg'

/**
 * Star History 图表地址（随深浅色切换 theme）
 */
export function getStarHistorySvgUrl(repoNames: string[] | undefined, isDark: boolean): string {
  const repos = (repoNames?.length ? repoNames : [...VIP_STAR_HISTORY_DEFAULT_REPOS])
    .map(repo => repo.toLowerCase())
    .join(',')

  const params = new URLSearchParams({
    repos,
    type: 'Date',
  })

  if (isDark)
    params.set('theme', 'dark')

  return `${STAR_HISTORY_API}?${params.toString()}`
}
