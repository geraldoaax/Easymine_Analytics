import { createContext, useState } from 'react'
import { useSelector } from 'dva'
import moment from 'moment'
import { Form } from 'antd'

import { fetch } from '../services/api'

export const MaintenanceContext = createContext()

const MaintenanceProvider = ({ children }) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [equipmentsTypes, setEquipmentsTypes] = useState(null)
  const [form] = Form.useForm()

  const currentUser = useSelector(state => state.user.currentUser)
  const userId = currentUser.UsuarioID
  const formatDate = 'YYYY-MM-DD HH:mm:ss'

  const LoadData = () => {
    return new Promise((resolve, reject) => {
      const { dateStart, dateEnd, equipmentTypeId } = form.getFieldsValue([
        'dateStart',
        'dateEnd',
        'equipmentTypeId',
      ])

      fetch({
        dateStart: moment(dateStart).format(formatDate),
        dateEnd: moment(dateEnd).format(formatDate),
        equipmentTypeId,
        userId,
      })
        .then(async response => {
          if (
            !response ||
            !response.data ||
            !response.filterOptions?.equipmentsTypes
          ) {
            return reject('Unknown data format')
          }
          setEquipmentsTypes(response.filterOptions.equipmentsTypes || [])
          setData(response.data)
          return resolve(0)
        })
        .catch(error => {
          console.log(error)
          reject(error)
        })
    })
  }

  const Search = async () => {
    if (loading) return
    setLoading(true)
    await LoadData().catch(error => {
      setData(null)
      console.log(error)
    })
    setLoading(false)
  }

  const resetData = () => {
    setData(null)
    setEquipmentsTypes(null)
  }

  return (
    <MaintenanceContext.Provider
      value={{
        data,
        equipmentsTypes,
        Search,
        resetData,
        loading,
        formRef: form,
      }}
    >
      {children}
    </MaintenanceContext.Provider>
  )
}

export default MaintenanceProvider
