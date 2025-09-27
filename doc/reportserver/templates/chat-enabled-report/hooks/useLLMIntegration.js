import { useCallback, useContext } from 'react'
import { ReportContext } from '../Context/ReportContext'

// Hook personalizado para integração com LLM
export const useLLMIntegration = () => {
  const { setChatLoading } = useContext(ReportContext)

  const sendMessage = useCallback(
    async (message, context = {}) => {
      setChatLoading(true)

      try {
        // Prepare o contexto para o LLM
        const systemContext = prepareSystemContext(context)

        // Chame a API do OpenRouter ou outro provedor
        const response = await callLLMAPI(
          message,
          systemContext,
          context.config
        )

        return response
      } catch (error) {
        console.error('Erro na integração LLM:', error)
        throw error
      } finally {
        setChatLoading(false)
      }
    },
    [setChatLoading]
  )

  const prepareSystemContext = context => {
    const { reportData, filters, config } = context

    let systemMessage =
      config?.systemPrompt || 'Você é um assistente de análise de dados.'

    // Adiciona contexto dos filtros ativos
    if (filters && Object.keys(filters).length > 0) {
      systemMessage += `\n\nFiltros ativos: ${JSON.stringify(filters, null, 2)}`
    }

    // Adiciona amostra dos dados se disponível
    if (reportData) {
      systemMessage += `\n\nDados do relatório (amostra): ${JSON.stringify(
        reportData.slice(0, 5),
        null,
        2
      )}`
    }

    return systemMessage
  }

  const callLLMAPI = async (message, systemContext, config) => {
    // Implementação da chamada para a API do LLM
    const apiUrl =
      process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1'
    const apiKey = process.env.OPENROUTER_API_KEY

    if (!apiKey) {
      throw new Error('API Key do OpenRouter não configurada')
    }

    const response = await fetch(`${apiUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': process.env.OPENROUTER_REFERER || '',
        'X-Title': process.env.OPENROUTER_APP_NAME || 'EasyMine Report Chat',
      },
      body: JSON.stringify({
        model: config?.model || 'openai/gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: systemContext,
          },
          {
            role: 'user',
            content: message,
          },
        ],
        max_tokens: config?.maxTokens || 1000,
        temperature: config?.temperature || 0.7,
      }),
    })

    if (!response.ok) {
      throw new Error(`Erro na API: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    return (
      data.choices[0]?.message?.content ||
      'Desculpe, não consegui processar sua solicitação.'
    )
  }

  return {
    sendMessage,
  }
}
