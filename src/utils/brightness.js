function rgbToHsv(r, g, b) {
  r = r / 255
  g = g / 255
  b = b / 255
  let max = Math.max(r, g, b)
  let min = Math.min(r, g, b)
  let h, s, v
  if (max === min) {
    h = 0
  } else if (max === r) {
    h = (60 * ((g - b) / (max - min))) % 360
  } else if (max === g) {
    h = 60 * ((b - r) / (max - min)) + 120
  } else if (max === b) {
    h = 60 * ((r - g) / (max - min)) + 240
  }
  if (max === 0) {
    s = 0
  } else {
    s = 1 - min / max
  }
  v = max
  return { h, s, v }
}
function colorToHsv(colorHex) {
  const rgbColor = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(colorHex)
  const r = parseInt(rgbColor[1], 16)
  const g = parseInt(rgbColor[2], 16)
  const b = parseInt(rgbColor[3], 16)
  return rgbToHsv(r, g, b)
}
export function brightness(colorHex, brightness) {
  if (typeof brightness !== 'number') {
    throw new Error('brightness must be a number')
  }
  if (brightness < 0 || brightness > 1) {
    throw new Error('brightness must be between 0 and 1')
  }
  if (!/^#([0-9a-f]{3}){1,2}$/i.test(colorHex)) {
    throw new Error('colorHex must be a valid hex color')
  }
  const hsv = colorToHsv(colorHex)
  hsv.v = brightness
  return `hsl(${hsv.h}, ${hsv.s * 100}%, ${hsv.v * 100}%)`
}
