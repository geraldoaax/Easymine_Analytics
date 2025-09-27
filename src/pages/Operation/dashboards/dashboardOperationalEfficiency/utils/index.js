import { getLocale } from 'umi'

export function formatNumber(value) {
  return Intl.NumberFormat(getLocale(), {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(value)
}