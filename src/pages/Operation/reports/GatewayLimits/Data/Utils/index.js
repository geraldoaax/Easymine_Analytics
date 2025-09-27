import { FILDS } from '../../Settings/Constants'

export const isOutRange = (payload, field) => {
  if (!payload) return false
  if (!field) return false
  if (!FILDS.includes(field)) return false

  const { [field]: value, [`${field}Min`]: min, [`${field}Max`]: max } = payload
  return (
    value === null || Number(value) < Number(min) || Number(value) > Number(max)
  )
}

export const isBelowMin = (payload, field) => {
  if (!payload) return false
  if (!field) return false
  if (!FILDS.includes(field)) return false

  const { [field]: value, [`${field}Min`]: min } = payload
  return value === null || Number(value) < Number(min)
}

export const isAboveMax = (payload, field) => {
  if (!payload) return false
  if (!field) return false
  if (!FILDS.includes(field)) return false

  const { [field]: value, [`${field}Max`]: max } = payload
  return value === null || Number(value) > Number(max)
}
