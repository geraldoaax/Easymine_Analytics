import { createContext, useState } from 'react'
import { Form, notification } from 'antd'
import { formatMessage } from 'umi'
import moment from 'moment'

import { fetch } from '../services/api'
import { getDefaultDateFormat } from '@/utils/report/tableUtils'

export const MovementsContext = createContext()

const emptyData = {
  filterOptions: {
    material: [],
    shift: [],
  },
  total: {
    movementBySpecification: [],
    movementByMaterial: [],
  },
  monthly: {
    daily: [],
    accumulated: 0,
  },
  shift: {
    movementByTurn: [],
    trips: [],
    equipments: {
      specifications: [],
      classification: [],
    },
    massInTon: {
      dataPerTurn: [],
      total: 0,
      physicalQuantity: 'ton',
    },
    productivity: {
      dataPerTurn: [],
      total: 0,
      physicalQuantity: 'ton/h',
    },
    effectiveProductivity: {
      dataPerTurn: [],
      total: 0,
      physicalQuantity: 'ton/htef',
    },
  },
}

const MovementsProvider = ({ children }) => {
  const [loading, setLoading] = useState(false)
  const [shiftFilterData, setShiftFilterData] = useState([])
  const [materialFilterData, setMaterialFilterData] = useState([])
  const [totalData, setTotalData] = useState(null)
  const [monthlyData, setMonthlyData] = useState(null)
  const [shiftData, setShiftData] = useState(null)
  const [filtersForm] = Form.useForm()

  const Search = async ({ dateStart, dateEnd, materialID, setorID }) => {
    setLoading(true)
    try {
      const result = await fetch({ dateStart, dateEnd, materialID, setorID })
      if (
        !result ||
        !result.total ||
        !result.monthly ||
        !result.shift ||
        !result.filterOptions
      ) {
        resetData()
        return
      }

      setMaterialFilterData(result.filterOptions.material)
      setShiftFilterData(result.filterOptions.shift)
      setTotalData(result.total)
      setMonthlyData(result.monthly)
      setShiftData(result.shift)
    } catch (error) {
      resetData()
      notification.error({
        description: formatMessage({
          id: 'dashboard.filter.submit.error',
        }),
      })
    } finally {
      setLoading(false)
    }
  }

  const resetData = () => {
    setMaterialFilterData([])
    setTotalData(prev => (!prev ? null : emptyData.total))
    setMonthlyData(prev => (!prev ? null : emptyData.monthly))
    setShiftData(prev => (!prev ? null : emptyData.shift))
  }

  const formatDate = date => {
    return moment(String(date).replace('Z', '')).format(getDefaultDateFormat())
  }

  return (
    <MovementsContext.Provider
      value={{
        loading,
        Search,
        resetData,
        materialFilterData,
        shiftFilterData,
        totalData,
        monthlyData,
        shiftData,
        filtersForm,
        formatDate,
      }}
    >
      {children}
    </MovementsContext.Provider>
  )
}

export default MovementsProvider
