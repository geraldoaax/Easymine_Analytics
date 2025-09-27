import { useViewMap } from '../MapContext'
import { ActionButton } from './components/ActionButton'
import { LayerActionButton } from './components/LayerActionButton'
import { ShapeActionButton } from './components/ShapeActionButton'
import { LegendActionButton } from './components/LegendActionButton'
import { SearchButtonAction } from './components/SearchButtonAction'
import { StyleActionButton } from './components/StyleActionButton'

export const MapActionsBar = ({
  position = { left: 50, top: 10 },
  visible = true,
  shouldHideWhenFullScreen = true,
  children,
  ...props
}) => {
  const { isFullScreen } = useViewMap()

  if (shouldHideWhenFullScreen && isFullScreen) return null

  return (
    <div
      style={{
        ...position,
        position: 'absolute',
        zIndex: 2,
        flexDirection: 'row',
        display: visible ? 'flex' : 'none',
      }}
      {...props}
    >
      {children}
    </div>
  )
}

MapActionsBar.SearchButton = SearchButtonAction
MapActionsBar.Button = ActionButton
MapActionsBar.LayerButton = LayerActionButton
MapActionsBar.ShapeButton = ShapeActionButton
MapActionsBar.StyleButton = StyleActionButton
MapActionsBar.LegendButton = LegendActionButton
