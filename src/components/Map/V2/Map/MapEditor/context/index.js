import { createContext, useContext } from 'react'

const MapEditorContext = createContext()

export const MapEditorProvider = ({ children, value }) => {
  return (
    <MapEditorContext.Provider value={{ ...value }}>
      {children}
    </MapEditorContext.Provider>
  )
}

export const useMapEditor = () => useContext(MapEditorContext)
