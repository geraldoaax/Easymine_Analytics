import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi'
import {
  fetchMaterialType,
  fetchMaterialTypeLinkAssociation,
} from './services/api'
import { StaticSelect } from '@/components/StaticSelect'

const { Option } = Select

function SelectMaterialType({
  onChange,
  value,
  disabled,
  CentroCustoClassificacaoID,
  EspMaterialID,
  allowSelectAll,
  OrigemID,
  TipoMaterialID,
  addDestination,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  // Verifica se os dados já estão carregados e se o material já está na lista
  const isDataAlreadyLoaded = (data, value) => {
    return _.isArray(data) && data.some(item => item.TipoMaterialID === value)
  }

  // Verifica se os IDs necessários para a primeira requisição estão presentes
  const shouldFetchMaterialTypeLinkAssociation = () => {
    return TipoMaterialID && !CentroCustoClassificacaoID && !addDestination
  }

  // Verifica se os IDs necessários para a primeira requisição estão presentes
  const shouldFetchMaterialTypeLinkAssociationAddDestination = () => {
    return OrigemID && addDestination && !CentroCustoClassificacaoID
  }

  // Verifica se os IDs necessários para a segunda requisição estão presentes
  const shouldFetchMaterialType = () => {
    return !CentroCustoClassificacaoID && !EspMaterialID && !addDestination
  }

  // Função genérica para buscar dados
  const fetchData = async (fetchFunction, params) => {
    setLoading(true)
    try {
      const result = await fetchFunction(params)
      if (_.isArray(result) && result.length > 0) {
        setData(result)

        //Se houver apenas um resultado, selecione-o automaticamente
        if (result.length === 1) {
          const singleItem = result[0]
          onChange(singleItem.TipoMaterialID, result) // Dispara o onChange com o único item
        }
      }
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    } finally {
      setLoading(false)
    }
  }

  // Carrega os dados com base nas condições
  const loadData = async () => {
    if (!addDestination) {
      if (isDataAlreadyLoaded(data, value)) {
        return
      }
    }

    setData([])

    if (shouldFetchMaterialTypeLinkAssociation()) {
      await fetchData(fetchMaterialTypeLinkAssociation, { TipoMaterialID })
    } else if (shouldFetchMaterialTypeLinkAssociationAddDestination()) {
      await fetchData(fetchMaterialTypeLinkAssociation, {
        OrigemID,
        addDestination,
      })
    } else if (shouldFetchMaterialType()) {
      await fetchData(fetchMaterialType, {
        CentroCustoClassificacaoID,
        EspMaterialID,
        OrigemID: Array.isArray(OrigemID) ? OrigemID[0] : OrigemID,
      })
    }
  }

  // Obtém o texto do item selecionado
  const getSelectedByValue = value => {
    if (value === -1 && allowSelectAll) {
      return 'TODOS'
    }
    const item = _.find(data, item => item.TipoMaterialID === value)
    return _.get(item, 'Descricao', '')
  }

  // Efeito para carregar os dados quando as dependências mudam
  useEffect(() => {
    loadData()
  }, [CentroCustoClassificacaoID, EspMaterialID, OrigemID, addDestination])

  if (disabled) {
    return <StaticSelect value={getSelectedByValue(value)} />
  }

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      size="default"
      optionFilterProp="children"
      onChange={value => onChange(value, data)} // Passa o valor e os dados para o onChange
      placeholder={formatMessage({ id: 'flow.placeholder.typematerial' })}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={typeof value === 'string' ? Number(value) : value}
      disabled={disabled}
    >
      {data.map(item => (
        <Option key={+item.TipoMaterialID} value={+item.TipoMaterialID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectMaterialType)
