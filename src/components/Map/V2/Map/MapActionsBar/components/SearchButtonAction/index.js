import { CloseOutlined, SearchOutlined } from '@ant-design/icons'
import { useEffect, useState } from 'react'
import { Modal, Typography } from 'antd'
import { formatMessage } from 'umi'
import { SelectEquipmentsTag } from '@/components/Filter/Selects/SelectEquipmentsTag'
import { useViewMap } from '@/components/Map/V2/Map/MapContext'
import { ActionButton } from '../ActionButton'

const { Text } = Typography

export const SearchButtonAction = ({ visible = true, ...props }) => {
  const [isSearching, setIsSearching] = useState(false)
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [selectedEquipmentId, setSelectedEquipmentId] = useState()
  const [options, setOptions] = useState([])

  const { equipments, resetViewport, focusOnPosition } = useViewMap()

  useEffect(() => {
    if (_.isArray(equipments)) {
      const mapEquipments = equipments.map(({ Tag, EquipamentoID }) => ({
        label: Tag,
        value: EquipamentoID,
      }))
      const uniqEquipments = _.uniqBy(mapEquipments, 'value')
      if (_.isEqual(options, uniqEquipments)) return
      setOptions(uniqEquipments)
    } else {
      setOptions([])
    }
  }, [equipments])

  const openModal = () => {
    setIsModalVisible(true)
  }

  const closeModal = () => {
    setIsModalVisible(false)
  }

  const handleOk = () => {
    setIsSearching(true)
    closeModal()
    focusOnEquipment(selectedEquipmentId)
  }

  const handleCancel = () => {
    closeModal()
  }

  const stopSearching = () => {
    setIsSearching(false)
    setSelectedEquipmentId(undefined)
    resetViewport()
  }

  const handleClick = () => {
    if (isSearching) {
      stopSearching()
    } else {
      openModal()
    }
  }

  const focusOnEquipment = EquipamentoID => {
    const equipment = equipments.find(
      item => item.EquipamentoID === EquipamentoID
    )
    if (!equipment) return
    const { Longitude: longitude, Latitude: latitude } = equipment

    focusOnPosition({ latitude, longitude })
  }

  return (
    <>
      <ActionButton
        hintId={isSearching ? 'mapEquipment.cancel' : 'mapEquipment.search'}
        onClick={handleClick}
        visible={visible}
        Icon={isSearching ? <CloseOutlined /> : <SearchOutlined />}
        {...props}
      />
      <Modal
        open={isModalVisible}
        onCancel={handleCancel}
        onOk={handleOk}
        title={formatMessage({ id: 'mapEquipment.filter.equipment' })}
        width={300}
        style={{
          borderRadius: 100,
        }}
      >
        <SelectEquipmentsTag
          onChange={value => setSelectedEquipmentId(value)}
          value={selectedEquipmentId}
          options={options}
        />
      </Modal>
    </>
  )
}
