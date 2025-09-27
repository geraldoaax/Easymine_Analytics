import { useEquipmentImage } from '@/Hooks/useEquipmentImage'
import { OptimizedImage } from '../OptimizedImage'
import { useEquipment } from '../../context'

export const Image = () => {
  const {
    EquipamentoID,
    Cheio,
    Online,
    UltimaLocalizacao,
    Direcao,
  } = useEquipment()
  const urlImage = useEquipmentImage({ EquipamentoID, Cheio, Online })

  return (
    <OptimizedImage
      src={urlImage}
      alt={EquipamentoID}
      direction={Direcao || UltimaLocalizacao?.Direcao}
    />
  )
}
