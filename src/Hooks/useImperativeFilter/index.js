import _ from 'lodash'
import { useState } from 'react'

export const useImperativeFilter = settings => {
  const settingsWithStates = settings.map(item => {
    const initial = _.get(item, 'initial')
    const [state, setState] = useState(initial)
    if (item.useAsStartDate || item.useAsEndDate) {
      const [stateDate, setStateDate] = useState(initial)
      function setStates(value) {
        setState(value)
        setStateDate(value)
      }
      return { ...item, state, setState: setStates, stateDate, setStateDate }
    }
    return { ...item, state, setState }
  })

  const states = {}
  settingsWithStates.forEach(item => {
    if (item.useAsStartDate || item.useAsEndDate) {
      states[item.name] = item.stateDate
    } else {
      states[item.name] =
        typeof item.map === 'function' ? item.map(item.state) : item.state
    }
  })

  // const states = settingsWithStates.map(item => {
  //   {}
  // })

  //#region  Validate

  if (!_.isArray(settings)) {
    throw new Error('settings bust be a array type')
  }
  //#endregion

  const reset = () => {
    for (let i = 0; i < settingsWithStates.length; i++) {
      const setState = _.get(settingsWithStates, `[${i}.setState]`, null)
      const initial = _.get(settingsWithStates, `[${i}.initial]`, null)
      if (setState) {
        setState(initial)
      }
    }
  }

  const set = (filterName, newValue) => {
    const setting = settingsWithStates.find(({ name }) => name === filterName)
    if (setting) {
      const setState = _.get(setting, 'setState', null)
      const setStateDate = _.get(setting, 'setStateDate', null)
      setStateDate && setStateDate(newValue)
      setState && setState(newValue)
    }
  }

  let options = []

  for (let i = 0; i < settingsWithStates.length; i++) {
    const setting = _.get(settingsWithStates, `[${i}]`, null)

    if (!setting) continue

    const name = _.get(setting, 'name', null)
    const value = _.get(setting, 'state', null)
    // const onChange = _.get(setting, 'setState', null)
    const titleId = _.get(setting, 'titleId')

    if (setting.useAsStartDate || setting.useAsEndDate) {
      const setState = _.get(setting, 'setState', null)
      const setStateDate = _.get(setting, 'setStateDate', null)
      const onChange = momentDate => {
        setState(momentDate)
        setStateDate(
          typeof momentDate?.format === 'function'
            ? momentDate.format('YYYY-MM-DD HH:mm:ss')
            : momentDate
        )
      }
      const valueString = _.get(setting, 'stateDate', null)
      options.push({ name, value, valueString, onChange, titleId })
    } else {
      const onChange = _.get(setting, 'setState', null)
      options.push({ name, value, onChange, titleId })
    }
  }

  return {
    imperativeFiltersValues: states,
    imperativeFilterOptions: options,
    ResetImperativeFilters: reset,
    SetImperativeFilters: set,
  }
}
