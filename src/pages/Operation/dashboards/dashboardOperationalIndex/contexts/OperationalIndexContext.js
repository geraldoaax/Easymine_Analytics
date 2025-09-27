import { createContext, useState } from 'react'
import moment from 'moment'
import { useSelector } from 'dva'
import { formatMessage } from 'umi'
import { notification } from 'antd'
import { fetch } from '../services/api'

import { useImperativeFilter } from '@/Hooks/useImperativeFilter'
import { imperativeFiltersSettings } from '../Settings/ImperativeFilters'
import { getDefaultDateFormat } from '@/utils/report/tableUtils'

export const OperationalIndexContext = createContext()

const OperationalIndexProvider = ({ children }) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [equipmentTypeId, setEquipmentTypeId] = useState(null)
  const [indicator, setIndicator] = useState(null)

  const currentUser = useSelector(state => state.user.currentUser)
  const userId = currentUser.UsuarioID
  const formatDate = 'YYYY-MM-DD HH:mm:ss'

  const {
    imperativeFiltersValues,
    imperativeFilterOptions,
    ResetImperativeFilters,
  } = useImperativeFilter(imperativeFiltersSettings)

  const LoadData = () => {
    return new Promise((resolve, reject) => {
      const { dateStart, dateEnd } = imperativeFiltersValues
      if (!dateStart || !dateEnd) {
        notification.error({
          description: formatMessage({ id: 'error.date.range' }),
        })
        return reject('Date range is required')
      }

      if (moment(dateStart).isAfter(moment(dateEnd))) {
        notification.error({
          description: formatMessage({
            id: 'chargingProgramming.date.start.is.after.date.end',
          }),
        })
        return reject('Date start is after date end')
      }

      fetch({
        dateStart: moment(dateStart).format(formatDate),
        dateEnd: moment(dateEnd).format(formatDate),
        userId,
      })
        .then(response => {
          if (!Array.isArray(response)) {
            return reject('Unknown data format')
          }
          setData(
            response.map(item => ({
              ...item,
              Data: moment(item.Data)
                .utc()
                .format(getDefaultDateFormat()),
            }))
          )
          return resolve(0)
        })
        .catch(error => {
          console.log(error)
          reject(error)
        })
    })
  }

  const StartLoad = async () => {
    setLoading(true)
    await LoadData().catch(error => {
      setData(null)
      console.log(error)
    })
    setLoading(false)
  }

  const Search = async () => {
    if (loading) return
    await StartLoad()
  }

  const resetData = () => {
    setData(null)
    setEquipmentTypeId(null)
    setIndicator(null)
    ResetImperativeFilters()
  }

  return (
    <OperationalIndexContext.Provider
      value={{
        data,
        equipmentTypeId,
        setEquipmentTypeId,
        indicator,
        setIndicator,
        Search,
        resetData,
        loading,
        imperativeFilterOptions,
        imperativeFiltersValues,
        ResetImperativeFilters,
      }}
    >
      {children}
    </OperationalIndexContext.Provider>
  )
}

export default OperationalIndexProvider
