import { Band } from './components/Band'
import { Dot } from './components/Dot'
import { Image } from './components/Image'
import { StateIcon } from './components/StateIcon'
import { Tooltip } from './components/Tooltip'
import { WifiIcon } from './components/WifiIcon'
import { EquipmentContext } from './context'

export const EquipmentMap = ({ equipment, children }) => {
  if (!equipment) return null

  return (
    <EquipmentContext.Provider value={{ ...equipment }}>
      {children}
    </EquipmentContext.Provider>
  )
}

EquipmentMap.Band = Band
EquipmentMap.Dot = Dot
EquipmentMap.Image = Image
EquipmentMap.StateIcon = StateIcon
EquipmentMap.WifiIcon = WifiIcon
EquipmentMap.Tooltip = Tooltip
