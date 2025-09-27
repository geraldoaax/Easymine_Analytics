import { createContext, useContext } from 'react'

export const EquipmentContext = createContext({})

export const useEquipment = () => {
  const context = useContext(EquipmentContext)

  if (!context) {
    throw new Error('EquipmentMap.* must be used within a EquipmentMap')
  }

  return context
}
