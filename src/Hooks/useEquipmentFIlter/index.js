// const filter = {
//   SetorID: {
//     predicate: (item) => filter === null || item.SetorID === 10,
//     map: item => ({ value: item.SetorID, label: item.Setor }),
//   },
// }

import { useEffect, useState } from 'react'

export const useEquipmentFilter = (collection, filter) => {
  const [dataFilterAll, setDataFilterAll] = useState(collection)
  const [dataOptions, setDataOptions] = useState({})

  const internalFilter = (collection, skip, predicates) => {
    let data = _.assign([], collection)
    for (let i = 0; i < predicates.length; i++) {
      const predicate = predicates[i]
      if (i === skip || !predicate) continue

      if (predicate) {
        data = _.filter(data, predicate)
      }
    }
    return data
  }

  useEffect(() => {
    const filtersKeys = Object.keys(filter)
    const predicates = filtersKeys.map(key => filter[key].predicate)
    let states = {}

    for (let i = 0; i < filtersKeys.length; i++) {
      const key = filtersKeys[i]
      const filteredMapped = internalFilter(collection, i, predicates).map(
        filter[key].map
      )

      const options = filteredMapped.filter(
        (item, index, self) =>
          index === self.findIndex(t => t.value === item.value)
      )

      states[key] = options
    }

    setDataOptions(states)

    const data = internalFilter(collection, -1, predicates)
    setDataFilterAll(data)
  }, [collection, filter])

  return [dataFilterAll, dataOptions]
}
