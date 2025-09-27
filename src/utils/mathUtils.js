// convert a object in number or return a default value
export const parseNumber = (value, defaultValue = 0) => {
  return isNaN(value) ? defaultValue : Number(value)
}

// limit a number between a min and max (both incluide)
export const constrain = (value, min, max, defaultValue = 0) => {
  return Math.min(Math.max(Number(parseNumber(value, defaultValue)), min), max)
}

// change the scale of number
export const remap = (
  value,
  in_min,
  in_max,
  out_min,
  out_max,
  defaultValue = 0
) => {
  return (
    ((parseNumber(value, defaultValue) - in_min) * (out_max - out_min)) /
    (in_max - in_min) +
    out_min
  )
}

export const isNaNumber = value => {
  return value === undefined || value === null || value === '' || isNaN(value)
}

export const isNumber = value => !isNaNumber(value)

export const leadingZero = (numero, tamanho) => {
  const type = typeof numero
  if (type !== 'number' && type !== 'string') return numero
  let numeroFormatado = type !== 'number' ? numero.toString() : numero
  while (numeroFormatado.length < tamanho) {
    numeroFormatado = '0' + numeroFormatado
  }
  return numeroFormatado
}


/**
 *  
 * @param {number} value 
 * @param {number} decimals 
 * @returns {string}
 */
export const formatNumber = (value, decimals = 2) => {
  return isNaNumber(value) ? '' : Number(value).toFixed(decimals)
}