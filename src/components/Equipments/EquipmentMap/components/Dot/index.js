import { useEquipment } from '../../context'

export const Dot = ({
  onlineColor = '#008400',
  offlineColor = '#d7231a ',
  borderColor = '#fff5',
  size = 10,
}) => {
  const { Online } = useEquipment()

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size,
        border: `1px solid ${borderColor}`,
        backgroundColor: Online ? onlineColor : offlineColor,
        boxShadow: `0px 0px 5px 1px rgba(0,0,0,0.25)`,
        cursor: 'pointer',
      }}
    />
  )
}
