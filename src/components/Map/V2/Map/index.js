import { MapView } from './MapView'
import { MapProvider } from './MapContext'
import { MapMarker } from './MapMarker'
import { MapActionsBar } from './MapActionsBar'
import { MapLayers } from './MapLayers'
import { MapShapes } from './MapShapes'
import { MapControls } from './MapControls'
import { MapFilters } from './MapFilters'
import { AnimationBar } from './MapAnimation/components/AnimationBar'
import { MapEditor } from './MapEditor'
import { MapCursorPosition } from './MapCursorPosition'
import { MapStatus } from './MapStatus'

const Map = ({ children, equipments, persistKey, ...props }) => {
  return (
    <div {...props}>
      <MapProvider equipments={equipments || []} persistKey={persistKey} >{children}   </MapProvider>
    </div>
  )
}

Map.View = MapView
Map.ActionsBar = MapActionsBar
Map.Marker = MapMarker
Map.Layers = MapLayers
Map.Shapes = MapShapes
Map.Controls = MapControls
Map.Filters = MapFilters
Map.Animation = AnimationBar
Map.Editor = MapEditor
Map.CursorPosition = MapCursorPosition
Map.Status = MapStatus

export { Map }
