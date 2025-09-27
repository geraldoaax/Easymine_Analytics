import { useState, useEffect, useMemo } from 'react'
import { getParameter } from './services/api'
import { isNumber } from '@/utils/mathUtils'

/**
 * 
 * @param {number} parameterId 
 * @param {string} defaultValue 
 * @returns {string}
 */
export const useParameter = (parameterId, defaultValue = '') => {
  const [parameter, setParameter] = useState('')

  useEffect(() => {
    getParameter({ ParametroID: parameterId }).then((response) => {
      setParameter(response?.Valor || defaultValue)
    })
  }, [parameterId])

  return parameter
}

/**
 * 
 * @param {number} parameterId 
 * @param {string} defaultValue 
 * @returns {[parameter: string, loading: boolean]}
 */
export const useParameterWithLoading = (parameterId, defaultValue = '') => {
  const [parameter, setParameter] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getParameter({ ParametroID: parameterId })
      .then((response) => {
        setParameter(response?.Valor || defaultValue)
      }).finally(() => {
        setLoading(false)
      })
  }, [parameterId])

  return [parameter, loading]
}


/**
 * 
 * @param {number} parameterId 
 * @param {boolean} defaultValue 
 * @returns {boolean}
 */
export const useParameterAsBoolean = (parameterId, defaultValue = false) => {
  const parameter = useParameter(parameterId, defaultValue ? 'S' : 'N')

  return useMemo(() => {
    return ['S', 'SIM'].includes(parameter?.toUpperCase())
  }, [parameter])
}

/**
 * 
 * @param {number} parameterId 
 * @param {string} defaultValue 
 * @returns {[parameter: boolean, loading: boolean]}
 */
export const useParameterAsBooleanWithLoading = (parameterId, defaultValue = false) => {
  const parameter = useParameterWithLoading(parameterId, defaultValue ? 'S' : 'N')

  return useMemo(() => {
    const state = ['S', 'SIM'].includes(parameter[0]?.toUpperCase())
    return [state, parameter[1]]
  }, [parameter])
}


/**
 * 
 * @param {number} parameterId 
 * @param {number} defaultValue 
 * @returns {number}
 */
export const useParameterAsNumber = (parameterId, defaultValue = 0) => {
  const parameter = useParameter(parameterId, defaultValue)

  return useMemo(() => {
    return isNumber(parameter) ? Number(parameter) : defaultValue
  }, [parameter])
}