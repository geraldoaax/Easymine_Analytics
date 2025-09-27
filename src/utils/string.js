export function standardizationWords(word) {
  const convertWord = word
    .substring(0, 1)
    .toUpperCase()
    .concat(word.substring(1).toLowerCase())
  return convertWord
}

export function shrink(info, size = 100, up = false) {
  if (!info) return ''

  const word = standardizationWords(info)
  if (word.length <= size) return up ? word.toUpperCase() : word
  const result = `${word.substring(size, 0)}...`

  return up ? result.toUpperCase() : result
}

export const removeAccents = str => {
  const com_acento =
    'ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝŔÞßàáâãäåæçèéêëìíîïðñòóôõöøùúûüýþÿŕçÇ'

  const sem_acento =
    'AAAAAAACEEEEIIIIDNOOOOOOUUUUYRsBaaaaaaaceeeeiiiionoooooouuuuybyrcC'
  let novastr = ''
  for (let i = 0; i < str.length; i++) {
    let troca = false
    for (let a = 0; a < com_acento.length; a++) {
      if (str.substr(i, 1) == com_acento.substr(a, 1)) {
        novastr += sem_acento.substr(a, 1)
        troca = true
        break
      }
    }
    if (troca == false) {
      novastr += str.substr(i, 1)
    }
  }
  return novastr
}
