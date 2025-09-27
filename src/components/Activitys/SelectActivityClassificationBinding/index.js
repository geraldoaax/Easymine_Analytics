import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage, history } from 'umi'
import { fetch, fetchLinkAssociation } from './services/api'
import { StaticSelect } from '@/components/StaticSelect'
import _ from 'lodash'

const { Option } = Select

function SelectActivityClassification({
  onChange,
  value,
  disabled,
  SourceSubclassificationID,
  DestinySubclassificationID,
  MaterialID,
  addDestination = false,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    try {
      let result = []

      if (
        SourceSubclassificationID &&
        DestinySubclassificationID &&
        MaterialID
      ) {
        result = await fetchLinkAssociation({
          SourceSubclassificationID: !addDestination
            ? SourceSubclassificationID
            : null,
          DestinySubclassificationID,
          MaterialID,
        })
      }

      if (_.isArray(result) && result.length > 0) {
        setData(result)
        // Filtra os resultados com base na whitelist e blacklist

        // Verifica se há apenas um item e faz o autoselect
        if (result.length === 1) {
          const singleItem = result[0]
          onChange && onChange(singleItem.CentroCustoClassificacaoID)
        }
      }
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [SourceSubclassificationID, DestinySubclassificationID, MaterialID])

  // // Se não houver dados e não estiver carregando, exibe um botão para redirecionar
  // if (!loading && data.length === 0 && !binding) {
  //   return (
  //     <StaticSelect
  //       value={formatMessage({ id: 'parameter.check.84' })}
  //       onClick={() => {
  //         history.push('/dashboard/basic/configuration/registers/Parameters')
  //       }}
  //     />
  //   )
  // }

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({
        id: 'activity.select.validationCostCenter',
      })}
      size="default"
      optionFilterProp="children"
      onChange={onChange}
      filterOption={(input, option) =>
        option.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
      allowClear={true}
    >
      {data.map(item => (
        <Option
          key={+item.CentroCustoClassificacaoID}
          value={+item.CentroCustoClassificacaoID}
        >
          {item.Classificacao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectActivityClassification)
