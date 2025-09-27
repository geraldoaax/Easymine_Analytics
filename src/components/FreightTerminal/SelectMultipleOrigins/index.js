// #region import do react, antd, dva e umi
import React, { useState, memo, useEffect } from 'react'
import { formatMessage } from 'umi'
import { Checkbox, Popconfirm, Table } from 'antd'
import { fetch } from './services/api'

import {
  getColumnSearchProps,
  searchType,
  createChooseMenu,
} from '@/utils/report/tableUtils'
import styles from './index.less'
import { DeleteOutlined } from '@ant-design/icons'

function SelectMultipleOrigins({
  onRemove,
  dontGetAssociated,
  showArea,
  activeOnly,
  externalData,
  onChange,
  value,
  scrollY = 250,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [dataState, setDataState] = useState([])
  const [selected, setSelected] = useState([])
  const [searchText, setSearchText] = useState('')
  const [searchedColumn, setSearchedColumn] = useState('')

  async function loadData() {
    setData([])
    setSelected([])
    setLoading(true)
    if (externalData && Array.isArray(externalData)) {
      const externalDataMap = externalData.map(item => {
        const checkState = dataState.find(
          ({ FrenteLocalID }) => item.FrenteLocalID === FrenteLocalID
        )
        return {
          ...item,
          Descricao: item.Origem,
          check: checkState ? checkState.check : item.Ativo,
        }
      })
      setDataState(externalDataMap)
      setData(externalDataMap)
      const filterSelected = externalData
        .filter(({ Ativo }) => Ativo)
        .map(({ FrenteLocalID }) => FrenteLocalID)
      setSelected(filterSelected)
      onChange && onChange(filterSelected)
      setValueState()
    } else {
      let result = await fetch({ dontGetAssociated, activeOnly })
      if (_.isArray(result) && result.length > 0) {
        setData(result.map(item => ({ ...item, check: false })))
      }
    }
    setLoading(false)
  }

  function changeState(prev, isChecked, id) {
    return prev.map(item => {
      if (item.FrenteLocalID === id || id === 'all') {
        const check = isChecked === null ? !item.check : isChecked
        const isDisabled = !!item.IDAssociacaoAreaAtiva
        return { ...item, check: isDisabled ? false : check }
      }
      return item
    })
  }

  function handleCheck(isChecked, FrenteLocalID, AreaID) {
    if (!!onRemove) {
      onRemove({ FrenteLocalID, AreaID })
      return
    }
    const newData = changeState(data, isChecked, FrenteLocalID)
    setData(newData)
    setDataState(newData)
    const cloneData = [...newData]
    const newSelects = cloneData
      .filter(({ check }) => check)
      .map(({ FrenteLocalID }) => FrenteLocalID)
    setSelected(newSelects)
    onChange && onChange(newSelects)
  }

  function handleSearch(selectedKeys, confirm, dataIndex) {
    confirm()
    setSearchText(selectedKeys[0])
    setSearchedColumn(dataIndex)
  }

  function handleReset(clearFilters, confirm) {
    clearFilters()
    setSearchText('')
    setSearchedColumn(null)
    confirm()
  }

  function setValueState() {
    if (value && typeof value === 'string') {
      const valueSplit = value.split(',').map(Number)
      if (
        Array.isArray(valueSplit) &&
        valueSplit.every(element => typeof element === 'number')
      ) {
        valueSplit.forEach(item => {
          setData(prev => changeState(prev, true, item))
        })
      }
    }
  }

  function checkAll() {
    const hasDisabled = data.filter(
      ({ IDAssociacaoAreaAtiva }) => !!IDAssociacaoAreaAtiva
    )
    if (selected.length < data.length - hasDisabled.length) {
      handleCheck(true, 'all')
    } else {
      handleCheck(false, 'all')
    }
  }

  useEffect(() => {
    loadData()
  }, [externalData])

  useEffect(() => {
    setValueState()
  }, [value])

  const columns = [
    {
      title: () =>
        !!onRemove ? (
          ''
        ) : (
          <Checkbox
            indeterminate={selected.length > 0 && selected.length < data.length}
            checked={selected.length === data.length}
            onChange={checkAll}
          />
        ),
      width: 50,
      key: 'check',
      dataIndex: 'check',
      align: 'left',
      render: (_, record) => {
        return !!onRemove ? (
          <Popconfirm
            title={`${formatMessage({ id: 'expressions.remove' })} ${
              record.Descricao
            }?`}
            okText={formatMessage({ id: 'expressions.yes' })}
            cancelText={formatMessage({ id: 'expressions.no' })}
            onConfirm={() =>
              handleCheck(false, record.FrenteLocalID, record.AreaID)
            }
          >
            <DeleteOutlined className={styles.iconDelete} />
          </Popconfirm>
        ) : (
          <Checkbox
            id={'check_' + record.FrenteLocalID}
            checked={record.check}
            onChange={e => handleCheck(e.target.checked, record.FrenteLocalID)}
            disabled={record?.IDAssociacaoAreaAtiva}
          />
        )
      },
      filters: !!onRemove
        ? false
        : createChooseMenu(
            ['expressions.no', 'expressions.yes'],
            [false, true]
          ),
      onFilter: (value, record) => record.check === value,
    },
    ...(showArea
      ? [
          {
            title: formatMessage({ id: 'field.area' }),
            key: 'Area',
            dataIndex: 'Area',
            align: 'left',
            ...getColumnSearchProps({
              dataIndex: 'Area',
              type: searchType.text,
              titleID: 'field.area',
              searchText,
              searchedColumn,
              handleSearch,
              handleReset,
              onRender: () => {},
            }),
          },
        ]
      : []),
    {
      title: formatMessage({ id: 'field.origin' }),
      key: 'Descricao',
      dataIndex: 'Descricao',
      align: 'left',
      ...getColumnSearchProps({
        dataIndex: 'Descricao',
        type: searchType.text,
        titleID: 'field.origin',
        searchText,
        searchedColumn,
        handleSearch,
        handleReset,
        onRender: () => {},
      }),
    },
    {
      title: formatMessage({ id: 'field.material' }),
      width: 200,
      key: 'Material',
      dataIndex: 'Material',
      align: 'center',
      ...getColumnSearchProps({
        dataIndex: 'Material',
        type: searchType.text,
        titleID: 'field.material',
        searchText,
        searchedColumn,
        handleSearch,
        handleReset,
        onRender: () => {},
      }),
    },
  ]

  function getCounterMessage() {
    const qtd = selected.length
    if (!!onRemove) {
      return `${qtd} ${formatMessage({
        id: `expressions.item${qtd > 1 ? 's' : ''}`,
      })}`
    }
    return qtd === data.length && qtd !== 0
      ? `(${qtd}) ${formatMessage({
          id: 'expressions.all',
        })}`
      : `${qtd} ${formatMessage({
          id: `expressions.selected.item${qtd > 1 ? 's' : ''}`,
        })}`
  }

  return (
    <>
      <Table
        dataSource={data}
        columns={columns}
        size="small"
        pagination={false}
        loading={loading}
        scroll={{ x: 'auto', y: scrollY }}
        onRow={record => {
          return {
            onClick: () => {
              if (!onRemove) handleCheck(null, record.FrenteLocalID)
            },
          }
        }}
        rowClassName={record => (!!onRemove ? ' ' : styles.rowSelect)}
        footer={() => {
          return (
            <div className={styles.rowFooter}>
              <spam className={styles.selectedItemsCounter}>
                {getCounterMessage()}
              </spam>
            </div>
          )
        }}
      />
    </>
  )
}

export default memo(SelectMultipleOrigins)
