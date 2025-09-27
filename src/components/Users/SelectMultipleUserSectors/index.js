import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { useSelector } from 'dva'
import SelectMultipleBase from '@/components/SelectMultipleBase'
import { fetchSectorPermissionByUserId } from './services/api'
import styles from './index.less'
import { Input } from 'antd'

function SelectMultipleUserSectors({
  onChange,
  value,
  disabled,
  SetorID,
  EquipamentoTipoRastreamentoID,
  externalData,
  allowClear = false,
  showUserPermissionAlert = false,
  actionUserWithoutPermission,
  ...rest
}) {
  const currentUser = useSelector(state => state.user.currentUser)
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [
    userWithoutSectorPermission,
    setUserWithoutSectorPermission,
  ] = useState(false)

  async function loadData() {
    setData([])
    setLoading(true)
    try {
      const userID = currentUser.UsuarioID
      if (userID) {
        const result = await fetchSectorPermissionByUserId({ userID })
        if (result && Array.isArray(result)) {
          setData(result)
          setUserWithoutSectorPermission(result.length === 0)
        }
      } else {
        setData([])
      }
    } finally {
      setLoading(false)
    }
  }

  async function loadExternalData() {
    setData([])
    setLoading(true)

    const result = externalData

    setData(result || [])
    setLoading(false)
  }

  useEffect(() => {
    _.isArray(externalData) ? loadExternalData() : loadData()
  }, [SetorID, EquipamentoTipoRastreamentoID, externalData])

  if (userWithoutSectorPermission) {
    actionUserWithoutPermission && actionUserWithoutPermission()
    if (showUserPermissionAlert) {
      return (
        <Input.TextArea
          status="warning"
          className={styles.userPermissionAlert}
          value={formatMessage({ id: 'sectorUser.permission.alert' })}
          autoSize={{ minRows: 1, maxRows: 6 }}
        />
      )
    }
  }

  return (
    <SelectMultipleBase
      className={styles.inputStyle}
      size="default"
      placeholder={formatMessage({
        id: 'sectorUser.select.placeholder',
      })}
      optionFilterProp="children"
      onChange={onChange}
      allowClear={allowClear}
      filterOption={(input, option) =>
        option.label
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
      options={data}
      fieldLabel="Descricao"
      fieldValue="UsuarioSetorID"
      {...rest}
    />
  )
}

export default memo(SelectMultipleUserSectors)
