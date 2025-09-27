import _ from 'lodash'
import { useMemo, useState } from 'react'

export const useOptionalFilter = (collection, settings) => {
  const settingsWithStates = settings.map(item => {
    const initial = _.get(item, 'initial')
    const [state, setState] = useState(initial)
    return { ...item, state, setState }
  })

  //#region  Validate

  if (!_.isArray(collection)) {
    throw new Error('collection bust be a array type')
  }

  if (!_.isArray(settings)) {
    throw new Error('predicates bust be a array type')
  }
  //#endregion

  const states = useMemo(() => {
    const statesArray = settingsWithStates.reduce((acc, item) => {
      const name = _.get(item, 'name')
      const state = item.state
      return { ...acc, [name]: state }
    }, {})
    return statesArray
  }, [settingsWithStates])

  const reset = () => {
    for (let i = 0; i < settingsWithStates.length; i++) {
      const setState = _.get(settingsWithStates, `[${i}.setState]`, null)
      const initial = _.get(settingsWithStates, `[${i}.initial]`, null)
      if (setState) {
        setState(initial)
      }
    }
  }

  const defaultFilter = (value, item) =>
    _.get(item, settingsWithStates[i].name) === value

  function internalFilter(collection, skip = -1) {
    let data = _.assign([], collection)

    for (let i = 0; i < settingsWithStates.length; i++) {
      if (i === skip) continue
      const predicate = _.get(
        settingsWithStates,
        `[${i}.filter]`,
        defaultFilter
      )

      const value = _.get(settingsWithStates, `[${i}].state`, null)

      if (typeof predicate === 'function') {
        data = _.uniq(
          _.filter(data, item => {
            return predicate(value, item)
          })
        )
      }
    }
    return data
  }

  let options = []
  const filteredData = internalFilter(collection)

  for (let i = 0; i < settingsWithStates.length; i++) {
    const setting = _.get(settingsWithStates, `[${i}]`, null)

    if (!setting) continue

    const data = internalFilter(collection, i)
    const mapFunction = _.get(settingsWithStates, `[${i}].map`, null)
    const dataMap =
      typeof mapFunction === 'function'
        ? data.map(item => mapFunction(item))
        : data

    const name = _.get(setting, 'name', null)
    const value = _.get(setting, 'state', null)
    const onChange = _.get(setting, 'setState', null)
    const titleId = _.get(setting, 'titleId', null)

    options.push({ data: dataMap, name, value, onChange, titleId })
  }

  return {
    filteredData,
    optionalFilterValues: states,
    optionalFilterOptions: options,
    ResetOptionalFilters: reset,
  }
}
