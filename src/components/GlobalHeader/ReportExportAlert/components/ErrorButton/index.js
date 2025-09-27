import { ExclamationCircleOutlined } from '@ant-design/icons'
import { Popover } from 'antd'
import { useSelector } from 'dva'
import { formatMessage } from 'umi'

export const ErrorButton = ({ message }) => {
  const currentUser = useSelector(state => state.user.currentUser)
  const UsuarioID = _.get(currentUser, 'UsuarioID')
  const isUserAdmin = UsuarioID === 2115

  return (
    <span style={{ cursor: 'pointer' }}>
      <Popover
        title={formatMessage({ id: 'report.export.alert.error' })}
        content={
          isUserAdmin
            ? formatMessage({
                id: message,
              })
            : null
        }
        placement="top"
        trigger="hover"
      >
        <ExclamationCircleOutlined
          style={{ color: 'red', fontSize: 16, marginLeft: 5 }}
        />
      </Popover>
    </span>
  )
}
