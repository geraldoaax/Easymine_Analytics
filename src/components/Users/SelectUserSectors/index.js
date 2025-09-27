import { notification, Select } from 'antd'
import { useSelector } from 'dva'
import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'
import { fetchSectorPermissionByUserId } from './services/api'

const { Option } = Select
// const TAG_SECTOR_ID = 'SelectUsersSectors.UsuarioSetorID'
const TAG_SECTOR_ID = 'CurrentSectorID'

function SelectUsersSectors({
  onChange,
  value,
  disabled,
  initialValue,
  autoSelect,
  report,
  dataSetorID,
  setorID,
  allowSelectAll = false,
  ...rest
}) {
  const currentUser = useSelector(state => state.user.currentUser)
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [select, setSelect] = useState([])
  const dataTestId = rest['data-test-id'] || 'select-user-sector'

  const openNotificationWithIcon = (
    type,
    returnMenssage,
    returnDescription
  ) => {
    notification[type]({
      message: returnMenssage,
      description: returnDescription,
    })
  }

  function persistUserId(UsuarioSetorID) {
    localStorage.setItem(TAG_SECTOR_ID, UsuarioSetorID)
  }

  function getLastUserId() {
    const result = localStorage.getItem(TAG_SECTOR_ID)
    if (!result || isNaN(result)) return null
    return Number(result)
  }

  async function loadData() {
    try {
      setData([])
      setLoading(true)

      const userID = currentUser.UsuarioID
      if (userID) {
        const result = await fetchSectorPermissionByUserId({ userID })
        if (Array.isArray(result) && result.length > 0) {
          const resultFiltered = result.filter(({ Ativo }) => Ativo === true)
          setData(resultFiltered)

          if (autoSelect && !value && resultFiltered.length > 0) {
            const selectRestore = resultFiltered.find(
              ({ UsuarioSetorID }) => UsuarioSetorID === getLastUserId()
            )

            if (selectRestore) {
              return onChange(
                selectRestore?.UsuarioSetorID,
                selectRestore?.Descricao
              )
            }

            const select = _.first(resultFiltered)
            select && onChange(select?.UsuarioSetorID, select?.Descricao)
          }
        } else {
          openNotificationWithIcon(
            'error',
            formatMessage({ id: 'user.sectors.not.designated' }),
            ''
          )
        }
      }
    } catch (error) {
      openNotificationWithIcon('error', error.message, '')
    } finally {
      setLoading(false)
    }
  }

  function getSelect(dataSetorID) {
    const uniqueSelectItens = [
      ...new Set(dataSetorID.map(data => data.setorID)),
    ]
    return setSelect(uniqueSelectItens)
  }

  useEffect(() => {
    if (report) {
      getSelect(dataSetorID)
    } else {
      loadData()
    }
  }, [value, setorID, dataSetorID])

  return (
    <Select
      data-test-id={dataTestId}
      style={{ minWidth: 200 }}
      defaultValue={initialValue}
      className="inputStyle"
      showSearch
      placeholder={formatMessage({ id: 'sectorUser.select.placeholder' })}
      size="default"
      optionFilterProp="children"
      onChange={(id, Descricao) => {
        persistUserId(id)
        console.log('id', id)
        onChange && onChange(id, Descricao)
      }}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
      // allowClear={true}
      {...rest}
    >
      {(allowSelectAll || report) && (
        <Option key={-1} value={-1}>
          {formatMessage({ id: 'expressions.all' })}
        </Option>
      )}
      {report
        ? select.map(item => (
          <Option key={item} value={item}>
            {item}
          </Option>
        ))
        : data.map(item => (
          <Option key={item.UsuarioSetorID} value={item.UsuarioSetorID}>
            {item.Descricao}
          </Option>
        ))}
    </Select>
  )
}

export default memo(SelectUsersSectors)
