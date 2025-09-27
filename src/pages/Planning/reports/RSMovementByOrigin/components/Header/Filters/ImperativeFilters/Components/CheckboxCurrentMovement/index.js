import React from 'react'
import { formatMessage } from 'umi'
import { Checkbox } from 'antd'

/**
 * Componente de checkbox para definir se é movimento atual.
 *
 * @param {Object} props
 * @param {boolean} props.value
 * @param {function(boolean):void} props.onChange
 * @param {Object} [props.rest]
 * @returns {JSX.Element}
 */
const CheckboxCurrentMovement = ({ value, onChange, ...rest }) => {
  /**
   * Manipula a mudança no checkbox.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e - Evento de mudança.
   */
  const handleChange = e => {
    onChange(e.target.checked)
  }

  return (
    <Checkbox {...rest} checked={value} onChange={handleChange}>
      {formatMessage({ id: 'field.current.movement' })}
    </Checkbox>
  )
}

export default CheckboxCurrentMovement
