import { WifiOutlined } from '@ant-design/icons'
import { useEquipment } from '../../context'

export const WifiIcon = () => {
  const { Online } = useEquipment()

  return (
    <WifiOutlined
      style={{
        color: Online ? '#00f00f' : '#4A4A4A',
        paddingTop: 5,
        paddingLeft: 5,
      }}
    />
  )
}
