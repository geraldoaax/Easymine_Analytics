import { createContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import moment from 'moment'
import { isNumber } from '@/utils/mathUtils'
import { useOptionalFilter } from '@/Hooks/useOptionalFilter'
import { useImperativeFilter } from '@/Hooks/useImperativeFilter'
import { optionalFiltersSettings } from '../Settings/OptionalFilters'
import { imperativeFiltersSettings } from '../Settings/ImperativeFilters'
import { openNotificationWithIcon } from '@/utils/notifications'

import { fetch } from '../Services/api'
import { tabColumnsMap } from '../Settings/TabColumns'
import { useSelector } from 'dva'
import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'



const PER_PAGE = 10

export const ReportContext = createContext()

export const ReportProvider = ({ children }) => {
  const [fullData, setFullData] = useState([])

  const [loading, setLoading] = useState(false)

  const {
    filteredData,
    optionalFilterOptions,
    ResetOptionalFilters,
  } = useOptionalFilter(fullData, optionalFiltersSettings)

  const {
    imperativeFiltersValues,
    imperativeFilterOptions,
    ResetImperativeFilters,
    SetImperativeFilters
  } = useImperativeFilter(imperativeFiltersSettings)

  const currentUser = useSelector(state => state.user.currentUser)

  //------------------------------------------------------------------\\

  const LoadNext = page => {
    return new Promise((resolve, reject) => {
      let nextPage = page;
      fetch({ ...imperativeFiltersValues, currentPage: nextPage, perPage: PER_PAGE, userId: currentUser?.UsuarioID })
        // userid: currentUser?.UsuarioID
        .then(response => {

          if (!_.isArray(response.data)) {
            // console.log('filter',imperativeFiltersValues, currentUser.UsuarioID  )
            return reject('Unknown data format')
          }

          setFullData(prev =>
            nextPage === 0 ? response.data : [...prev, ...response.data]
          )

          if (response.data.length < PER_PAGE) {
            return resolve(0)
          }
          nextPage = page + 1
          resolve(nextPage)
        })
        .catch(error => {
          console.log(error)
          reject(error)
        })
    })
  }

  const StartLoad = async () => {
    setLoading(true)

    let page = 0

    do {
      page = await LoadNext(page).catch(error => {
        setFullData([])
        console.log(error)
      })
    } while (isNumber(page) && page > 0)

    setLoading(false)
  }

  //TODO: implement
  const ResetLoad = () => { }

  const dateInRange = () => {
    const dateStart = _.get(imperativeFiltersValues, 'dateStart')
    const dateEnd = _.get(imperativeFiltersValues, 'dateEnd')

    
    const dateStartMoment = typeof dateStart?.format === 'function'
      ? dateStart.format('YYYY-MM-DD HH:mm:ss')
      : dateStart;
    const dateEndMoment = typeof dateEnd?.format === 'function'
      ? dateEnd.format('YYYY-MM-DD HH:mm:ss')
      : dateEnd;

    if (!dateStartMoment || !dateEndMoment) return false


    const dateDiff = moment(dateEndMoment).diff(moment(dateStartMoment), 'seconds')

    return dateDiff <= 900
  }

  const Search = async () => {
    if (!dateInRange()) {
      return openNotificationWithIcon( 'warning',
        formatMessage({ id: 'tachograph.error.date.dateLimit' }))
    }
    if (loading) return
    await StartLoad()
  }

  // useEffect(() => {
  //   console.log('fullData', fullData)
  // }, [fullData])

  // useEffect(() => {
  //   StartLoad().catch(error => {
  //     console.log(error)
  //   })
  // }, [])



  return (
    <ReportContext.Provider
      value={{
        ResetImperativeFilters,
        ResetOptionalFilters,
        Search,
        fullData,
        filteredData: tabColumnsMap
          ? filteredData.map(tabColumnsMap)
          : filteredData,
        loading,
        optionalFilterOptions,
        imperativeFilterOptions,
        imperativeFiltersValues,
        SetImperativeFilters
      }}
    >
      {children}
    </ReportContext.Provider>
  )
}
