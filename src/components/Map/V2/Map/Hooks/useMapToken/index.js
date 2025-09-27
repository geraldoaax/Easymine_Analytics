import { useState, useEffect } from 'react'
import { getToken } from './services/api'


/**
 * 
 * @returns {string} token
 */
export const useMapToken = () => {

  const [token, setToken] = useState('')

  const loadToken = async () => {
    try {
      const responseToken = await getToken()
      if (typeof responseToken === 'string')
        setToken(responseToken)
    }
    catch (error) {
      console.error('useMapToken error', error)
    }
  }

  useEffect(() => {
    loadToken().catch(console.error)
  }, [])

  return token

}