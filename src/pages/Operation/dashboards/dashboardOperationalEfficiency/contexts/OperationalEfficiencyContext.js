import { createContext, useState, useContext } from 'react'
import { fetchReport } from '../services/api'

export const OperationalEfficiencyContext = createContext()
export const useAppContext = () => useContext(OperationalEfficiencyContext)

const OperationalEfficiencyProvider = ({ children }) => {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)

  const LoadData = async () => {
    return new Promise((resolve, reject) => {
      fetchReport()
        .then(resp => {
          if (!resp) {
            return reject(new Error('No response from server'))
          }

          const responseProps = [
            'InfoMaquinasCarga',
            'PrincipaisMotivosPerdas',
            'PrincipaisMotivosAtrasos',
          ]

          const allIsArray = responseProps.every(prop =>
            Array.isArray(resp[prop])
          )
          setData(allIsArray ? resp : null)
          return resolve(0)
        })
        .catch(error => {
          console.error('Error fetching report data:', error)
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
  }

  return (
    <OperationalEfficiencyContext.Provider
      value={{
        data,
        Search,
        resetData,
        loading,
      }}
    >
      {children}
    </OperationalEfficiencyContext.Provider>
  )
}

export default OperationalEfficiencyProvider
