import { createContext, useState, useContext, useEffect } from 'react'
import momentTz from 'moment-timezone'
import { useImperativeFilter } from '@/Hooks/useImperativeFilter'
import { imperativeFiltersSettings } from '../Settings/ImperativeFilters'
import { fetchReport, fetchLogos } from '../Services/api'

export const ReportContext = createContext()
export const useAppContext = () => useContext(ReportContext)

export const ReportProvider = ({ children }) => {
  const [loading, setLoading] = useState(false)
  const [fullData, setFullData] = useState(null)
  const [logos, setLogs] = useState({
    easymineLogo: null,
    clientLogo: null,
  })

  const {
    imperativeFiltersValues,
    imperativeFilterOptions,
    ResetImperativeFilters,
  } = useImperativeFilter(imperativeFiltersSettings)

  const LoadData = async () => {
    setLoading(true)
    const { dateStart, dateEnd, material = '-1' } = imperativeFiltersValues
    const dataInicial = momentTz(dateStart).format('YYYYMMDD HH:mm:ss')
    const dataFinal = momentTz(dateEnd).format('YYYYMMDD HH:mm:ss')

    await fetchReport({
      dateStart: dataInicial,
      dateEnd: dataFinal,
      material,
    })
      .then(resp => {
        if (
          !resp ||
          ((!resp.produtividadeGeralEspecificacao?.length ||
            resp.produtividadeGeralEspecificacao?.length < 2) &&
            !resp.produtividadePorHoraEspecificacao?.length &&
            !resp.resumoTipoModelo?.length &&
            !resp.produtividadePorModelo?.length &&
            !resp.principaisCausasAtraso?.length &&
            !resp.producaoPorHora?.length &&
            !resp.indicadoresOpTipoModelo?.length &&
            !resp.topProdutividadeCarga?.length &&
            !resp.indicadoresOpCargaTransporte?.length)
        ) {
          setFullData(null)
        } else {
          setFullData(resp)
        }
      })
      .catch(error => {
        setFullData(null)
        console.error('Error fetching report data:', error)
      })
      .finally(() => setLoading(false))
  }

  const LoadLogos = async () => {
    try {
      const result = await fetchLogos()
      const easymineLogo = result?.data.find(
        logo =>
          (String(logo.Descricao)
            .toLocaleUpperCase()
            .trim() === 'LOGO EASYMINE' ||
            String(logo.NomeArquivo)
              .toLocaleLowerCase()
              .includes('easymine')) &&
          logo.Ativo === true
      )
      const clientLogo = result?.data.find(
        logo => logo.UsarComoCliente === true
      )
      setLogs({
        easymineLogo: bufferToBase64(easymineLogo.Imagem) || null,
        clientLogo: bufferToBase64(clientLogo.Imagem) || null,
      })
    } catch (error) {
      console.error('Error fetching logos:', error)
      setLogs({
        easymineLogo: null,
        clientLogo: null,
      })
    }
  }

  const Search = async () => {
    if (loading) return
    await LoadData()
  }

  useEffect(() => {
    LoadLogos()
  }, [])

  return (
    <ReportContext.Provider
      value={{
        Search,
        loading,
        ResetImperativeFilters,
        imperativeFilterOptions,
        imperativeFiltersValues,
        fullData,
        logos,
      }}
    >
      {children}
    </ReportContext.Provider>
  )
}

function bufferToBase64(buffer) {
  try {
    const uint8Array = new Uint8Array(buffer.data)
    const base64String = btoa(String.fromCharCode(...uint8Array))
    const imageSrc = `data:image/png;base64,${base64String}`
    return imageSrc
  } catch (error) {
    console.error('Error converting buffer to base64:', error)
    return null
  }
}
