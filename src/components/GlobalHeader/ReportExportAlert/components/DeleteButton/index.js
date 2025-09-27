import { ConfirmYesNo } from '@/components/Dialogs/ConfirmYesNo'
import { DeleteOutlined } from '@ant-design/icons'
import { Popover } from 'antd'
import { formatMessage } from 'umi'
import style from './index.less'

export const DeleteButton = ({ onClick }) => {
  const handleDelete = async () => {
    const result = await ConfirmYesNo(
      formatMessage({ id: 'report.export.alert.delete.confirm' })
    )

    if (result) {
      onClick && onClick()
    }
  }

  return <DeleteOutlined onClick={handleDelete} className={style.deleteIcon} />
}
