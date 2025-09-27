import { useImperativeFilter } from '@/Hooks/useImperativeFilter'
import { createContext, useCallback, useState } from 'react'
import { CHAT_CONFIG } from '../Settings/Constants'
import {
  chatContextFilters,
  imperativeFiltersSettings,
} from '../Settings/ImperativeFilters'

export const ReportContext = createContext()

export const ReportProvider = ({ children }) => {
  const [loading, setLoading] = useState(false)
  const [searchData, setSearchData] = useState()
  const [reportData, setReportData] = useState(null) // Dados do relatório para contexto do chat
  const [chatHistory, setChatHistory] = useState([])
  const [chatLoading, setChatLoading] = useState(false)

  const {
    imperativeFiltersValues,
    imperativeFilterOptions,
    ResetImperativeFilters,
  } = useImperativeFilter(imperativeFiltersSettings)

  const Search = async () => {
    setSearchData(new Date().getTime())
  }

  // Configure os filtros que serão enviados para o Report Server
  function getFilters() {
    const { ExampleFilterID } = imperativeFiltersValues
    return {
      ExampleFilterID,
      // Adicione outros filtros aqui conforme configurado em ImperativeFilters.js
    }
  }

  // Função para obter contexto dos filtros para o chat
  const getFiltersContext = useCallback(() => {
    const activeFilters = getFilters()
    const contextFilters = chatContextFilters.reduce((acc, filterName) => {
      if (activeFilters[filterName]) {
        acc[filterName] = activeFilters[filterName]
      }
      return acc
    }, {})

    return contextFilters
  }, [imperativeFiltersValues])

  // Função para adicionar mensagem ao chat
  const addChatMessage = useCallback(
    (message, isUser = true) => {
      setChatHistory(prev => [
        ...prev,
        {
          id: Date.now(),
          message,
          isUser,
          timestamp: new Date().toISOString(),
          filters: isUser ? getFiltersContext() : null,
        },
      ])
    },
    [getFiltersContext]
  )

  // Função para limpar histórico do chat
  const clearChatHistory = useCallback(() => {
    setChatHistory([])
  }, [])

  return (
    <ReportContext.Provider
      value={{
        // Estados originais
        imperativeFiltersValues,
        ResetImperativeFilters,
        Search,
        imperativeFilterOptions,
        loading,
        setLoading,
        getFilters,
        searchData,

        // Novos estados para chat/LLM
        reportData,
        setReportData,
        chatHistory,
        setChatHistory,
        chatLoading,
        setChatLoading,
        addChatMessage,
        clearChatHistory,
        getFiltersContext,
        chatConfig: CHAT_CONFIG,
      }}
    >
      {children}
    </ReportContext.Provider>
  )
}
