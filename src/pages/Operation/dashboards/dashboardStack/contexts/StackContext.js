import { createContext, useEffect, useState } from 'react'
import { Form, notification } from 'antd'
import { formatMessage } from 'umi'
import { fetch } from '../services/api'

export const StackContext = createContext()

const StackProvider = ({ children }) => {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)
  const [filtersForm] = Form.useForm()

  const LoadData = () => {
    return new Promise((resolve, reject) => {
      fetch({ pilhaId: -1 })
        .then(response => {
          if (!response || !Array.isArray(response.data)) {
            return reject('Unknown data format')
          }

          setData(response.data)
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
      notification.error({
        message: formatMessage({ id: 'dashboard.filter.submit.error' }),
        description: error.message || error.toString(),
      })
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
  }

  useEffect(() => {
    Search()
  }, [])

  return (
    <StackContext.Provider
      value={{
        data,
        loading,
        filtersForm,
        Search,
        resetData,
        loading,
      }}
    >
      {children}
    </StackContext.Provider>
  )
}

export default StackProvider
