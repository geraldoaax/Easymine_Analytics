import { removeAccents } from '@/utils/string'
import { formatMessage } from 'umi'

const filterOptions = (data, result, fullMenu) => {
  let ret = Object.assign([], result)
  if (_.isArray(data) && _.isArray(fullMenu))
    for (let i = 0; i < data.length; i++) {
      const item = data[i]
      const fullItem = fullMenu[i]
      if ((fullItem?.routes || []).length === 0) {
        const func = formatMessage({ id: item.locale })
        const found = _.find(ret, ({ label }) => {
          return label === func
        })
        // console.log('found', item.routes)
        if (!_.find(ret, ({ label }) => label === func))
          ret.push({
            value: [func, item.path],
            key: item.path,
            label: func,
            routes: item.routes,
          })
      } else {
        ret = ret.concat(filterOptions(item.routes, result, fullItem?.routes))
      }
    }

  return ret
}

const findWord = (word, keyword) => {
  const _word = removeAccents(word).toLocaleLowerCase()
  const _keyword = removeAccents(keyword).toLocaleLowerCase()

  return _word.indexOf(_keyword) > -1
}

export const mapMenuOptions = (menu, fullMenu) => {
  let options = filterOptions(menu, [], fullMenu)
  options = _.sortBy(options, 'label')
  return Object.assign([], options)
}

export const filterMenu = (data, keyWord) => {
  return keyWord.length === 0
    ? data
    : data
        .map(item => {
          if (
            formatMessage({ id: item.locale }) &&
            findWord(formatMessage({ id: item.locale }), keyWord)
          ) {
            return { ...item }
          }

          return (item.routes || []).length > 0
            ? {
                ...item,
                children: filterMenu(item.children || [], keyWord),
                routes: filterMenu(item.routes || [], keyWord),
              }
            : undefined

          return undefined
        })
        .filter(item => item)
  // : data
  //     .map(item => {
  //       if (
  //         (formatMessage({ id: item.locale }) &&
  //           findWord(formatMessage({ id: item.locale }), keyWord)) ||
  //         filterMenu(item.routes || [], keyWord).length > 0
  //       ) {
  //         return {
  //           ...item,
  //           children: filterMenu(item.children || [], keyWord),
  //           routes: filterMenu(item.routes || [], keyWord),
  //         }
  //       }

  //       return undefined
  //     })
  //     .filter(item => item)
}
