import { createContext, useState, useContext } from 'react'
import { useImperativeFilter } from '@/Hooks/useImperativeFilter'
import { imperativeFiltersSettings } from '../Settings/ImperativeFilters'
import { fetchReport } from '../Services/api'

export const OperationalControlContext = createContext()
export const useAppContext = () => useContext(OperationalControlContext)

const OperationalControlProvider = ({ children }) => {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)

  const {
    imperativeFiltersValues,
    imperativeFilterOptions,
    ResetImperativeFilters,
  } = useImperativeFilter(imperativeFiltersSettings)

  const LoadData = async () => {
    return new Promise((resolve, reject) => {
      const { SetorID = -1 } = imperativeFiltersValues

      fetchReport({ SetorID })
        .then(resp => {
          if (!resp) {
            return reject(new Error('No response from server'))
          }

          const responseProps = [
            'controleFilaCarga',
            'controleFilaDescarga',
            'controleFilaPorHora',
            'producaoPorHora',
            'dadosCicloUltimaHora',
            'topProdutividade',
            'produtividadeMaquinaCarga',
            'topHorasOciosasMaquinaCarga',
            'percentualTempoCarregamento',
            'equipamentosTransporteInfoCiclo',
            'produtividadeToneladasMovimentadasTurno',
            'produtividadeCaminhoes',
            'topHorasOciosasEquipamentosTransporte',
            'movimentacaoTotalTipoMaterial',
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
    ResetImperativeFilters()
  }

  return (
    <OperationalControlContext.Provider
      value={{
        data,
        Search,
        resetData,
        loading,
        imperativeFilterOptions,
        imperativeFiltersValues,
        ResetImperativeFilters,
      }}
    >
      {children}
    </OperationalControlContext.Provider>
  )
}

export default OperationalControlProvider
