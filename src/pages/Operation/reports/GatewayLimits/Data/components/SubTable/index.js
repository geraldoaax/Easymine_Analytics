import { Table, Typography } from 'antd'
import { tabSubTableColumns, tabSubTableColumnsMap } from './TabColumns'
import { formatMessage } from 'umi'
import { getColumnSearchProps } from '@/utils/report/tableUtils'
import React, { useState, useEffect, useCallback } from 'react'
import classNames from 'classnames'
import styles from './index.less'
import { FILDS } from '../../../Settings/Constants'
import { formatInfinity } from '@/components/Input/InputNumber'
import { isAboveMax, isBelowMin } from '../../Utils'

const { Text } = Typography

export const SubTable = ({ payload }) => {
  const [data, setData] = useState([])
  const [searchText, setSearchText] = useState('')
  const [searchedColumn, setSearchedColumn] = useState('')

  const columns = tabSubTableColumns.map(item => {
    return {
      'data-test-id': item.name,
      width: 120,
      key: item.name,
      dataIndex: item.name,
      align: 'center',
      ...item,
      title: formatMessage({ id: item.titleId }),
      ...getColumnSearchProps({
        dataIndex: item.name,
        type: item.type,
        titleID: item.titleId,
        searchText,
        searchedColumn,
        handleSearch: () => {},
        handleReset: () => {},
      }),
      render: (text, record) => {
        const bellow = item.name === 'LimiteMinimo' && record.isBelowMin
        const above = item.name === 'LimiteMaximo' && record.isAboveMax
        const value = item.name === 'ValorAtingido'
        const limits = bellow || above
        const backgroundColor = value
          ? '#cc3838'
          : limits
          ? '#1890ff'
          : undefined

        return (
          <div
            style={{
              backgroundColor,
              color: !!backgroundColor ? '#fff' : undefined,
              fontWeight: !!backgroundColor ? 'bold' : undefined,
            }}
          >
            <Text>{text}</Text>
          </div>
        )
      },
    }
  })

  const parseData = useCallback(item => {
    const result = []

    for (const field of FILDS) {
      const Equipamento = _.get(item, 'Equipamento', null)
      const DataHoraInicio = _.get(item, 'DataHoraInicio', null)
      const ValorAtingido = _.get(item, field, null)
      const LimiteMinimo = _.get(item, `${field}Min`, null)
      const LimiteMaximo = _.get(item, `${field}Max`, null)
      const Coluna = field
      console.log('field', field)
      console.log('ValorAtingido', ValorAtingido)
      console.log('LimiteMinimo', LimiteMinimo)
      console.log('LimiteMaximo', LimiteMaximo)

      if (
        ValorAtingido === null ||
        Number(ValorAtingido) < Number(LimiteMinimo) ||
        Number(ValorAtingido) > Number(LimiteMaximo)
      ) {
        const newItem = {
          Equipamento,
          DataHoraInicio,
          Coluna,
          LimiteMinimo: formatInfinity(LimiteMinimo),
          ValorAtingido,
          LimiteMaximo: formatInfinity(LimiteMaximo),
          isBelowMin: ValorAtingido < LimiteMinimo,
          isAboveMax: ValorAtingido > LimiteMaximo,
        }
        result.push(newItem)
      }
    }
    return result
  }, [])

  useEffect(() => {
    if (payload) {
      console.log('payload', payload)
      const d = parseData(payload)

      console.log('d', d)
      setData(d.map(tabSubTableColumnsMap))
    } else {
      setData([])
    }
  }, [payload])

  return (
    <Table
      style={{
        maxWidth: 1300,
        margin: 20,
      }}
      bordered
      size="small"
      // scroll={{ y: '40vh'}}
      columns={columns}
      dataSource={_.cloneDeep(data)}
      pagination={false}
    />
  )
}
