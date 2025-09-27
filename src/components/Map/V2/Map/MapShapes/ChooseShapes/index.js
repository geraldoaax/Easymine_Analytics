import { memo, useMemo } from 'react'
import { useViewMap } from '../../MapContext'
import { GenericShapefileLayer } from '../Shapes/GenericShapefileLayer'

export const ChooseShapes = memo(({ shapes, ...props }) => {
  const { mapShapes } = useViewMap()

  const SelectedComponent = useMemo(() => {
    const item =
      shapes.find(shape => {
        return shape.OriginalName === mapShapes
      }) || null

    if (!item) return null

    return (
      <GenericShapefileLayer
        url={item.URLGeoserver}
        color={item.Color ? item.Color : 'blue'}
      />
    )
  }, [mapShapes, shapes])

  return <div {...props}>{SelectedComponent}</div>
})
