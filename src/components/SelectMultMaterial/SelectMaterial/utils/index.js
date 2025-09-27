
/**
 * 
 * @param {number[][]} arr 
 * @param {number[]} value 
 * @param {number} index
 */
export const isDuplicate = (arr, index) => {
  if (!Array.isArray(arr)) {
    return false
  }

  const value = arr[index]

  if (!Array.isArray(value)) {
    return false
  }

  if (value.filter(v => v !== undefined).length === 0) {
    return false
  }

  const found = arr.findIndex((v, i) => {
    if (i === index) {
      return false
    }

    if (!Array.isArray(v) || !Array.isArray(value)) return false

    if (v.length !== 2 || value.length !== 2) return false

    return v[0] === value[0] && v[1] === value[1]
  })

  return found !== -1

}