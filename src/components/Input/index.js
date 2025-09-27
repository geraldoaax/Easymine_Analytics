import { StaticSelect } from '@/components/StaticSelect'
import { Input as InternalInput, InputProps as InternalInputProps } from 'antd'
import { useEffect, useState } from 'react'
import { TStringMethods, TReplacers } from './types'

/**
 * @typedef {object} InputProps
 * @property {string} value - O valor inicial do campo de input.
 * @property {boolean} disabled - Se verdadeiro, desabilita o campo de input e renderiza um StaticSelect.
 * @property {TReplacers} replacers - Um array de objetos, onde cada objeto possui as propriedades `searchValue` e `replaceValue`.
 * @property {TStringMethods} stringMethods - Um array de métodos da classe String (por exemplo, toLowerCase, trim) que serão aplicados sequencialmente ao valor do input.
 * @property {function} onChange - Função de callback chamada sempre que o valor do input mudar. Recebe o novo valor.
 */

/**
 *
 * @param {InternalInputProps & InputProps} props
 * @returns {JSX.Element}
 */
export const Input = ({
  value,
  disabled,
  replacers,
  stringMethods,
  onChange,
  ...props
}) => {
  const [internalValue, setInternalValue] = useState(value)

  function onChangeValue(e) {
    let newValue = e.target.value

    if (replacers && Array.isArray(replacers)) {
      for (const { searchValue, replaceValue } of replacers) {
        newValue = newValue.replace(searchValue, replaceValue)
      }
    }

    if (stringMethods && Array.isArray(stringMethods)) {
      for (const item of stringMethods) {
        const fn = typeof item === 'string' ? item : item.method
        const args = typeof item === 'string' ? [] : item.args

        newValue = String(newValue)[fn](...args)
      }
    }

    setInternalValue(newValue)
    onChange && onChange(newValue)
  }

  useEffect(() => {
    setInternalValue(value)
  }, [value])

  if (disabled) return <StaticSelect value={internalValue} />
  return (
    <InternalInput value={internalValue} onChange={onChangeValue} {...props} />
  )
}
