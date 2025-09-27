import { formatMessage, getLocale } from 'umi'
import { Button } from 'antd'
import { FileExcelTwoTone } from '@ant-design/icons'
import styles from './index.less'
import { sendRequestUrl } from '../../api'
import { useSelector } from 'dva'
import { ConfirmYesNo } from '@/components/Dialogs/ConfirmYesNo'
import { openNotificationWithIcon } from '@/utils/notifications'

export const Xls = ({ description, type, parameters }) => {
  const currentUser = useSelector(state => state.user.currentUser)

  const handleSubmit = async () => {
    const userID = _.get(currentUser, 'UsuarioID')
    const locale = getLocale()

    const ok = await ConfirmYesNo(
      formatMessage({ id: 'message.confirm.export.title' }),
      formatMessage({ id: 'message.confirm.export' })
    )

    if (!ok) return

    const result = await sendRequestUrl({
      userID,
      description,
      type,
      parameters: {
        ...parameters,
        userID,
      },
      locale,
    })

    const message = _.get(result, 'message', null)

    if (message) {
      openNotificationWithIcon(
        message.includes('success') ? 'success' : 'error',
        formatMessage({ id: message })
      )
    }
  }

  return (
    <Button
      onClick={handleSubmit}
      className={styles.Button}
      shape="circle"
      icon={<FileExcelTwoTone twoToneColor="#00a854" />}
    />
  )
}
