import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'dva'
import { Redirect } from 'umi'

import { getCookies } from '@/utils/cookies'
import PageLoading from '@/components/PageLoading'

const AuthWrapper = ({ children }) => {
  const [loading, setLoading] = useState(true)
  const [isLogged, setIsLogged] = useState(false)

  useEffect(() => {
    setIsLogged(!!getCookies('token'))
    setLoading(false)
  }, [])

  if (loading) return <PageLoading />

  return <>{isLogged ? <Redirect to="/dashboard/monitoring" /> : children}</>
}

export default AuthWrapper
