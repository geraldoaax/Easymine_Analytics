import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'dva'
import { Redirect } from 'umi'

import PageLoading from '@/components/PageLoading'
import { getCookies } from '@/utils/cookies'

const AuthWrapper = ({ children }) => {
  const dispatch = useDispatch()
  const loading = useSelector(
    state => state.loading.effects['user/fetchCurrent']
  )
  const { currentUser } = useSelector(state => state.user)
  const [initialized, setInitialized] = useState(false)

  useEffect(() => {
    dispatch({
      type: 'user/fetchCurrent',
    })
    dispatch({
      type: 'settings/getSetting',
    })
    dispatch({
      type: 'image/fetch',
    })
  }, [])

  useEffect(() => {
    if (loading && !initialized) setInitialized(true)
    if (
      !loading &&
      initialized &&
      (!currentUser || !Object.keys(currentUser).length)
    ) {
      let refresh = getCookies('refreshToken')
      let token = getCookies('token')
      if (!(refresh && token)) {
        dispatch({
          type: 'login/logout',
        })
      }
    }
  }, [initialized, loading])

  if (!initialized || loading) return <PageLoading />

  return currentUser ? children : <Redirect to="/user/login" />
}

export default AuthWrapper
