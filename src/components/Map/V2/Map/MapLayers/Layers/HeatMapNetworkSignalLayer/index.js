import { HeatMapLayer } from '../HeatMapLayer'

export const HeatMapNetworkSignalLayer = ({
  visible = true,
  opacity = 0.5,
  payload,
}) => {
  const { geojson, scale, property } = payload

  return (
    <HeatMapLayer
      geojson={geojson}
      visible={visible}
      opacity={opacity}
      scale={scale}
      property={property}
    />
  )
}
