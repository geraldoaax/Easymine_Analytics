import React, { useState, useEffect, Children } from 'react'
import { Select, Tooltip } from 'antd'
import { formatMessage } from 'umi'
import { AimOutlined, CheckCircleFilled, ShrinkOutlined } from '@ant-design/icons'
import styles from './index.less' 

const SelectMultipleBaseOptional = ({
  onChange,
  options: data = [],
  fieldLabel = 'label',
  fieldValue = 'value',
  optionAllID = -1,
  value,
  ...rest
}) => {
  /**
   * @type {[number, (value: number)=>void]}
   */
  const [selectedValues, setSelectedValues] = useState([])
  const [selectValue, setSelectValue] = useState([])
  const [allData, setAllData] = useState([])
  const [options, setOptions] = useState([])

  /**
   * @type {(values: number[])=>number[]}
   */
  const handleChange = values => {
    /**
     * Representa a quantidade total de opções disponíveis.
     * @type {number}
     */
    const totalDeOpcoes = options.length
    setSelectedValues(prev => {
      /**
       * Verifica se a opção "todos" estava selecionada anteriormente.
       *
       * Essa variável indica se a opção correspondente ao ID `optionAllID`
       * estava presente na lista de opções selecionadas anteriormente (`prev`).
       *
       * @type {boolean}
       */
      const todosEstavamSelecionadosAntes = prev.includes(optionAllID)
      /**
       * Lista de valores selecionados, excluindo a opção "todos".
       *
       * Esta variável contém um array que filtra os itens de `values`,
       * removendo qualquer item que corresponda ao ID da opção "todos" (`optionAllID`).
       *
       * @type {number[]}
       * @const
       */
      const selecionadosSemAOpcaoTodos = [
        ...values.filter(item => item !== optionAllID),
      ]
      /**
       * Indica se a opção "todos" foi removida da seleção.
       *
       * Esta variável é verdadeira se a quantidade de itens em `selecionadosSemAOpcaoTodos`
       * for igual ao total de opções disponíveis (`totalDeOpcoes`),
       * implicando que a opção "todos" não está entre os selecionados.
       *
       * @type {boolean}
       * @const
       */
      const opcaoTodosFoiRemovida =
        selecionadosSemAOpcaoTodos.length === totalDeOpcoes
      /**
       * Indica se a opção "todos" está atualmente selecionada.
       *
       * Esta variável é verdadeira se a lista de valores (`values`) contém
       * o ID da opção "todos" (`optionAllID`).
       *
       * @type {boolean}
       * @const
       */
      const opcaoTodosFoiSelecionada = values.includes(optionAllID)

      /**
       * @type {number[]}
       */
      const data = (() => {
        // Se a opção "todos" foi selecionada e anteriormente não estava selecionada,
        // e ainda há opções não selecionadas, então selecionamos todas as opções.
        if (
          !todosEstavamSelecionadosAntes &&
          selecionadosSemAOpcaoTodos.length < totalDeOpcoes &&
          opcaoTodosFoiSelecionada
        ) {
          return [...options.map(item => item[fieldValue]), optionAllID]
        }

        // Se a opção "todos" estava selecionada anteriormente e foi clicada para remoção,
        // desmarcamos todas as opções, retornando um array vazio.
        if (todosEstavamSelecionadosAntes && opcaoTodosFoiRemovida) {
          return [optionAllID]
        }

        // Se todas as opções estavam selecionadas anteriormente,
        // desmarcamos a opção "todos" e a opção atualmente selecionada,
        // retornando a lista de opções restantes.
        if (todosEstavamSelecionadosAntes) {
          return selecionadosSemAOpcaoTodos
        }

        // Se só existe uma opção e ela foi selecionada,
        // marcamos a opção como selecionada.
        if (
          totalDeOpcoes === 1 &&
          values.length === 1 &&
          values[0] === options[0][fieldValue]
        ) {
          return values
        }

        // Se as opções forem zeradas, mantém o valor já selecionado de TODOS
        if (values.length === 0) {
          return [optionAllID]
        }

        // Se a quantidade de novos valores selecionados é igual ao total de opções,
        // marcamos a opção "todos" adicionando seu ID à lista de valores.
        if (values.length === totalDeOpcoes) {
          return [...values, optionAllID]
        }

        // Se nenhuma das condições anteriores foi atendida,
        // retornamos os valores selecionados atuais.
        return values
      })()
      onChange && onChange(getValueOnChange(data))
      return data
    })
    // }
  }

  /**
   * @type {()=>number[]}
   */
  function loadValue() {
    if (value && (Array.isArray(value) || typeof value === 'number')) {
      const values = Array.isArray(value) ? value : [value]
      const newValues = values.includes(optionAllID)
        ? [...options.map(option => option[fieldValue]), optionAllID]
        : values.filter(
            valueSelected =>
              !!options.find(item => item[fieldValue] === valueSelected)
          )
      setSelectedValues(newValues)
      return newValues
    }
    return []
  }

  function filterDuplicates(options) {
    if (!_.isArray(options)) return []

    const uniqueOptions = options
      .filter(
        (current, index, _options) =>
          _options.findIndex(t => t[fieldValue] === current[fieldValue]) ===
          index
      )
      .map(data => ({
        [fieldValue]: data[fieldValue],
        [fieldLabel]: data[fieldLabel],
      }))

    return uniqueOptions.filter(item => item)
  }

  function getValueOnChange(data) {
    if (
      (Array.isArray(data) && data.includes(optionAllID)) ||
      data == optionAllID
    ) {
      return [optionAllID]
    }
    if (Array.isArray(data) && data.length) {
      return data
    }
    return undefined
  }

  useEffect(() => {
    const result = loadValue()
    if (Array.isArray(data) && !_.isEqual(data, allData)) {
      setAllData(data)
      setOptions(filterDuplicates(data))
      onChange && onChange(getValueOnChange(result))
    }
  }, [data])

  useEffect(() => {
    if (!_.isEqual(value, selectValue)) {
      setSelectValue(value)
      loadValue()
    }
  }, [value])

  return (
    <Select
      optionLabelProp="text"
      onChange={handleChange}
      value={selectedValues}
      {...rest}
      allowClear={false}
      options={[
        {
          value: optionAllID,
          label: formatMessage({ id: 'expressions.all' }).toUpperCase(),
          text : formatMessage({ id: 'expressions.all' }).toUpperCase(),
        },
        ...options.map(item => ({
          value: item[fieldValue],
          label:
          <div>
            <AimOutlined
            className={styles.buttonStyle}
            onClick={(e) => {
              e.stopPropagation()
              handleChange([item[fieldValue]])          
            }}
            />
              {String(item[fieldLabel])}          
          </div>           
          ,
          text: item[fieldLabel],
        })),
      ]}
      defaultValue={Array.isArray(value) ? value : [value]}
      mode="multiple"
      maxTagCount={selectedValues.includes(optionAllID) ? 0 : 'responsive'}
      maxTagPlaceholder={omittedValues => {
        const omitted = omittedValues.length
        return (
          <Tooltip
            overlayStyle={{ pointerEvents: 'none' }}
            title={omittedValues.filter(({ value }) => value !== optionAllID)
            .map(({ label  }) => label )                                    
           .join(', ')
         }

          >
            <span>
              {selectedValues.includes(optionAllID)
                ? formatMessage({ id: 'expressions.all' }).toUpperCase()
                : `${
                    omitted === selectedValues.length
                      ? `${omitted} ${formatMessage({
                          id: `expressions.selected.item${
                            omitted > 1 ? 's' : ''
                          }`,
                        })}`
                      : `+ ${omitted} ...`
                  }`}
            </span>
          </Tooltip>
        )
      }}
    />
  )
}

export default React.memo(SelectMultipleBaseOptional)
