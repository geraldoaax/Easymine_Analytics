import { createContext, useEffect, useState, useContext } from 'react'
import { useOptionalFilter } from '@/Hooks/useOptionalFilter'
import { useImperativeFilter } from '@/Hooks/useImperativeFilter'
import { optionalFiltersSettings } from '../Settings/OptionalFilters'
import { imperativeFiltersSettings } from '../Settings/ImperativeFilters'
import { tabColumnsMap } from '../Settings/TabColumns'
import { fetch, getContents } from '../Services/api'

export const ReportContext = createContext()
export const useAppContext = () => useContext(ReportContext)

export const ReportProvider = ({ children }) => {
  const [loading, setLoading] = useState(false)
  const [fullData, setFullData] = useState([])
  const [record, setRecord] = useState(null)
  const [contents, setContents] = useState([])

  const {
    filteredData,
    optionalFilterOptions,
    ResetOptionalFilters,
  } = useOptionalFilter(fullData, optionalFiltersSettings)

  const {
    imperativeFiltersValues,
    imperativeFilterOptions,
    ResetImperativeFilters,
  } = useImperativeFilter(imperativeFiltersSettings)

  //------------------------------------------------------------------\\

  const LoadData = () => {
    return new Promise((resolve, reject) => {
      const { dateStart, dateEnd } = imperativeFiltersValues;
      fetch({ dataInicio: dateStart, dataFim: dateEnd })
        .then(response => {
          if (!_.isArray(response)) {
            return reject('Unknown data format')
          }

          const dataProducaoTeores = response.map((item) => {
            const contentsProps = {}
            contents.forEach(content => {
              if ([null, undefined].includes(item[content.Descricao])) {
                contentsProps[content.Descricao] = 0
              }
            });
            return {
              ...item,
              ...contentsProps,
            }
          })

          setFullData(dataProducaoTeores)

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

    await getContents().then(async resp => {
      if (_.isArray(resp) && resp.length) {
        const contentsOrderById = resp.sort((a, b) => a.IdTeor - b.IdTeor)
        setContents(contentsOrderById)
        await LoadData().catch(error => {
          setFullData([])
          console.log(error)
        })
      }
    })
      .catch(error => {
        console.log(error)
      })


    setLoading(false)
  }

  //TODO: implement
  const ResetLoad = () => { }

  const Search = async () => {
    if (loading) return
    await StartLoad()
  }

  // useEffect(() => {
  //   StartLoad().catch(error => {
  //     console.log(error)
  //   })
  // }, [])


  return (
    <ReportContext.Provider
      value={{
        imperativeFiltersValues,
        imperativeFilterOptions,
        ResetImperativeFilters,
        optionalFilterOptions,
        ResetOptionalFilters,
        filteredData: tabColumnsMap
          ? filteredData.map(tabColumnsMap)
          : filteredData,
        Search,
        loading,
        record,
        setRecord,
        contents,
      }}
    >
      {children}
    </ReportContext.Provider>
  )
}
