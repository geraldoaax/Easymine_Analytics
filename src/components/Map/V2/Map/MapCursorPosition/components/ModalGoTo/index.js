import React from "react"
import { Modal, InputNumber } from "antd"
import { useState } from "react"

export const ModalGoTo = ({ onSubmit, onVisibityChange, visible }) => {

  const [latitude, setLatitude] = useState(null)
  const [longitude, setLongitude] = useState(null)

  const handleHidden = () => onVisibityChange(false)

  const handleSubmit = () => {
    onSubmit({
      latitude,
      longitude
    })
    handleHidden()
  }


  return (
    <Modal
      title="Ir para"
      open={visible}
      onOk={handleSubmit}
      onCancel={handleHidden}
    >

      <p>Coordenadas</p>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>

        <InputNumber
          style={{ width: '50%' }}
          onChange={setLongitude} value={longitude} />
        <InputNumber
          style={{ width: '50%' }}
          onChange={setLatitude} value={latitude} />
      </div>

    </Modal>
  )


}