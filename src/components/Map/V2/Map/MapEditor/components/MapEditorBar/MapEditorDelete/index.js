import { CloseCircleOutlined } from '@ant-design/icons'
import { useMapEditor } from '../../../context'
import { MapEditorButton } from '../MapEditorButton'
import style from './index.less'
import { ConfirmYesNo } from '@/components/Dialogs/ConfirmYesNo'
import { formatMessage } from 'umi'

export const MapEditorDelete = () => {
  const { onDelete, mapEditorRef } = useMapEditor()

  const features = mapEditorRef.current?.getFeatures()

  const handleDelete = async () => {
    const isYes = await ConfirmYesNo(
      formatMessage({ id: 'geomfeatures.button.delete' }),
      formatMessage({ id: 'geomfeatures.button.delete.confirm' })
    )

    if (isYes) onDelete && onDelete()
  }

  if (!features) return null

  return (
    <MapEditorButton
      titleId={'geomfeatures.button.delete'}
      disabled={!features.length}
      onClick={handleDelete}
      Icon={<CloseCircleOutlined className={style.icon} />}
    />
  )
}
