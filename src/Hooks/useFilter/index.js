// Requiring the lodash library
// const _ = require('lodash')
o

export const useFilter = (collection, predicates) => {
  //#region  Validate

  if (!_.isArray(collection)) {
    throw new Error('collection bust be a array type')
  }

  if (!_.isArray(predicates)) {
    throw new Error('predicates bust be a array type')
  }
  //#endregion

  function internalfilter(collection, skip) {
    let data = _.assign([], collection)
    for (let i = 0; i < predicates.length; i++) {
      const predicate = predicates[i]
      if (i === skip || !predicate) continue

      if (predicate) {
        return _.uniq(_.filter(data, predicate))
      }
    }
    return data
  }
  let states = []

  for (let i = -1; i < predicates.length; i++) {
    const data = internalfilter(collection, i)

    states.push(data)
  }

  return states
}
