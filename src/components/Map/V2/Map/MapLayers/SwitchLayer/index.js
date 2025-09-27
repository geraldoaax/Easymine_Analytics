import { memo, useMemo } from 'react'
import { useViewMap } from '../../MapContext'

export const SwitchLayer = memo(({ children, loading, ...props }) => {
  const { mapLayer } = useViewMap()

  const SelectedComponent = useMemo(() => {
    if (!children) return null

    if (!_.isArray(children)) return children.key === mapLayer ? children : null

    return (
      children.find(child => {
        return child.key === mapLayer
      }) || null
    )
  }, [mapLayer, children])

  if (loading) return null

  return <div {...props}>{SelectedComponent}</div>
})
