import { Checkbox, Spin, notification } from 'antd'
import { useState } from 'react'
import { validate } from './services/api'
import { VALICAO_STATUS } from '../../../Settings/Constants'

const openNotificationWithIcon = (type, returnMenssage, returnDescription) => {
  notification[type]({
    message: returnMenssage,
    description: returnDescription,
  })
}

export const CheckboxValidation = ({ id, checked, onShouldUpdate, disabled }) => {
  const [loading, setLoading] = useState(false)

  const handleToggle = async newChecked => {
    try {
      setLoading(true)
      const result = await validate({
        CicloID: id,
        CicloValidacaoStatusID: newChecked
          ? VALICAO_STATUS.VALIDADO
          : VALICAO_STATUS.AGUARDANDO_VALIDACAO,
      })

      const error = _.get(result, 'error', false)

      if (error) {
        return openNotificationWithIcon(
          'error',
          formatMessage({ id: 'error' }),
          formatMessage({ id: error })
        )
      }

      onShouldUpdate && onShouldUpdate(result)
    } catch (error) {
      notification.error({
        message: formatMessage({ id: 'error' }),
        description: error.message,
      })
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <Spin />

  return (
    <Checkbox
      style={{
        marginTop: '2px',
      }}
      checked={checked}
      onChange={e => handleToggle(e.target.checked)}
      disabled={disabled}
    />
  )
}
