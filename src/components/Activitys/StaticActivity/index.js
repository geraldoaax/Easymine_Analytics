import React, { useEffect, useState } from 'react'
import { fetchActivityById } from './services/api'
import { StaticSelect } from '@/components/StaticSelect'
import { openNotificationWithIcon } from '@/utils/notifications'


export const StaticActivity = ({
  value, description
}) => {
  const [loading, setLoading] = useState(false)
  const [internalDescription, setInternalDescription] = useState('')

  async function loadData() {
    setInternalDescription('')
    setLoading(true)
    try {
      const result = await fetchActivityById({ FrenteID: value })
      setInternalDescription(_.get(result, 'Descricao', ''))
    } catch (error) {
      openNotificationWithIcon('error', 'Erro ao carregar atividade', error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (description) return setInternalDescription(description)
    loadData()
  }, [value, description])

  return <StaticSelect value={internalDescription} loading={loading} />
}

