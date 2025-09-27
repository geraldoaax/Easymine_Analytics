import { Modal, Button, Typography } from 'antd'
import { useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import style from './index.less'

const { Text } = Typography

const pallet = [
  '#080808',
  '#5D330C',
  '#494E57',
  '#5C5C5C',
  '#A3A3A3',
  '#FFFFFF',
  '#00FF00',
  '#B6CE43',
  '#3DBA00',
  '#246E1B',
  '#16615D',
  '#CC262E',
  '#DA746D',
  '#FF3D00',
  '#FF007F',
  '#FF00FF',
  '#F2CFC8',
  '#FFA3A3',
  '#FFC8C8',
  '#852DC2',
  '#4E08A7',
  '#2F134A',
  '#0000FF',
  '#3151D8',
  '#3D7BFF',
  '#00BFFF',
  '#00FFFF',
  '#49BEDA',
  '#30D1D1',
  '#80C9C2',
  '#FFFF00',
  '#FC8E1E',
  '#FF7F00',

  null,
]

const ColorSelectorItem = ({ color, onClick, borderLight }) => {
  const borderColor = borderLight ? '#ddd' : '#333'
  return (
    <div
      className={style['color-selector-item']}
      style={{
        backgroundColor: color,
        border: color
          ? `1px solid ${borderColor}`
          : `1px dashed ${borderColor}`,
      }}
      onClick={() => onClick(color)}
    />
  )
}

const ColorSelectorModal = ({ visible, onSelectColor, onCancel, titleId }) => {
  return (
    <Modal
      title={formatMessage({ id: titleId })}
      open={visible}
      onCancel={onCancel}
      footer={[
        <Button key="back" onClick={onCancel} type="primary">
          {formatMessage({ id: 'expressions.cancel' })}
        </Button>,
      ]}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {pallet.map((color, index) => (
          <ColorSelectorItem
            key={index}
            color={color}
            onClick={onSelectColor}
          />
        ))}
      </div>
    </Modal>
  )
}

const ColorSelectorFallback = ({ fallbackTitleId }) => {
  return <Text strong>{formatMessage({ id: fallbackTitleId })}</Text>
}

export const ColorSelector = ({
  id,
  titleId,
  fallbackTitleId,
  color,
  onSelectColor,
}) => {
  const [openModal, setOpenModal] = useState(false)

  const isValidId = typeof id === 'number'

  const handleOpenModal = () => setOpenModal(true)
  const handleCloseModal = () => setOpenModal(false)
  const handleSelectColor = color => {
    onSelectColor && onSelectColor(color, id)
    handleCloseModal()
  }

  return (
    <div className={style['color-selector']}>
      {isValidId ? (
        <ColorSelectorItem
          color={color}
          onClick={handleOpenModal}
          borderLight
        />
      ) : (
        <ColorSelectorFallback fallbackTitleId={fallbackTitleId} />
      )}
      <ColorSelectorModal
        visible={openModal}
        onSelectColor={handleSelectColor}
        onCancel={handleCloseModal}
        titleId={titleId}
      />
    </div>
  )
}
