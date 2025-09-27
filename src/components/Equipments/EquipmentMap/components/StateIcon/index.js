import { ToolTwoTone, WarningTwoTone } from '@ant-design/icons'
import { useEquipment } from '../../context'

export const StateIcon = () => {
  const { Cod } = useEquipment()

  if (typeof Cod !== 'string') return null

  switch (Cod.substring(0, 2)) {
    case 'HM':
      return (
        <ToolTwoTone
          twoToneColor="#9b2a23"
          style={{
            paddingTop: 5,
            paddingLeft: 5,
          }}
        />
      )
    case 'HO':
      return (
        <WarningTwoTone
          twoToneColor="#fcaf16"
          style={{
            paddingTop: 5,
            paddingLeft: 5,
          }}
        />
      )
    default:
      return null
  }
}
