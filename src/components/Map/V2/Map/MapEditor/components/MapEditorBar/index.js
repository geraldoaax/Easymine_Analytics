import { MapEditorAddPoint } from './MapEditorAddPoint'
import { MapEditorDelete } from './MapEditorDelete'
import { MapEditorDraw } from './MapEditorDraw'
import { MapEditorFocus } from './MapEditorFocus'
import { MapEditorRemovePoint } from './MapEditorRemovePoint'
import { MapEditorSave } from './MapEditorSave'

export const MapEditorBar = ({
  position = { left: 10, top: 10 },
  children,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        ...position,
      }}
    >
      {children}
    </div>
  )
}

MapEditorBar.AddPoint = MapEditorAddPoint
MapEditorBar.RemovePoint = MapEditorRemovePoint
MapEditorBar.Save = MapEditorSave
MapEditorBar.Delete = MapEditorDelete
MapEditorBar.Draw = MapEditorDraw
MapEditorBar.Focus = MapEditorFocus
