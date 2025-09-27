import React, { createContext, useState } from 'react'

export const MapContext = createContext({
  setSelectedFeature: () => {},
  setPolygonType: () => {},
  setColor: () => {},
  setOnFinish: () => {},
  setJson: () => {},
  setGroup: () => {},
})

const MapContextProvider = ({ children }) => {
  const [polygonName, setPolygonName] = useState()
  const [polygonType, setPolygonType] = useState()
  const [color, setColor] = useState({ r: 60, g: 178, b: 208 })
  const [selectedFeature, setSelectedFeature] = useState()
  const [onFinish, setOnFinish] = useState(false)
  const [tableData, setTableData] = useState([])
  const [intersection, setIntersection] = useState(false)
  const [resetClimates, setResetClimates] = useState(0)
  const [polygonArea, setPolygonArea] = useState(0)
  const [equipmentData, setEquipmentData] = useState()
  const [layerSelected, setLayerSelected] = useState()
  const [json, setJson] = useState()
  const [group, setGroup] = useState(null)

  return (
    <MapContext.Provider
      value={{
        color,
        polygonName,
        polygonType,
        selectedFeature,
        setColor,
        setPolygonName,
        setPolygonType,
        setSelectedFeature,
        tableData,
        setTableData,
        onFinish,
        setOnFinish,
        intersection,
        setIntersection,
        resetClimates,
        setResetClimates,
        polygonArea,
        setPolygonArea,
        equipmentData,
        setEquipmentData,
        layerSelected,
        setLayerSelected,
        json,
        setJson,
        group,
        setGroup,
      }}
    >
      {children}
    </MapContext.Provider>
  )
}

export default MapContextProvider
