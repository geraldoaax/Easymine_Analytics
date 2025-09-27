import { createContext, useContext } from 'react'

export const MapPopupContext = createContext()

export const usePopupMap = () => useContext(MapPopupContext)
