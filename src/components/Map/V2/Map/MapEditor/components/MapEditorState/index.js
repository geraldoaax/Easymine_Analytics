import { useMapEditor } from '../../context'
import { formatMessage } from 'umi'

export const MapEditorState = ({ position = { top: 10, right: 10 } }) => {
  const { isViewMode, isDrawMode, isEditMode, isModifyMode } = useMapEditor()

  const getDescription = () => {
    if (isViewMode)
      return `${formatMessage({ id: 'map.editor.mode' })} ${formatMessage({
        id: 'map.editor.mode.view',
      })}`
    if (isDrawMode)
      return `${formatMessage({ id: 'map.editor.mode' })} ${formatMessage({
        id: 'map.editor.mode.draw',
      })}`
    if (isEditMode)
      return `${formatMessage({ id: 'map.editor.mode' })} ${formatMessage({
        id: 'map.editor.mode.edit',
      })}`
    if (isModifyMode)
      return `${formatMessage({ id: 'map.editor.mode' })} ${formatMessage({
        id: 'map.editor.mode.modify',
      })}`
    return `${formatMessage({ id: 'map.editor.mode' })} ${formatMessage({
      id: 'map.editor.mode.view',
    })}`
  }

  return (
    <div
      style={{
        position: 'absolute',
        ...position,
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: '5px 10px',
      }}
    >
      {getDescription()}
    </div>
  )
}
