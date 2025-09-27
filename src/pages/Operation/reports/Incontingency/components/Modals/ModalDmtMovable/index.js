import React, { useState, useContext } from 'react'
import { Modal, Typography, Button, Spin } from 'antd'
import { formatMessage } from 'umi'
import { CalculatorOutlined } from '@ant-design/icons'
import { openNotificationWithIcon } from '@/utils/notifications'
import { ReportContext } from '@/pages/Operation/reports/Incontingency/Context/ReportContext'
import { getCycleDMTMovable } from '../../../Services/api'
import { fetch } from './../ModalOptions/Services/api'

const { Text } = Typography

export const ModalDmtMovable = () => {
  const {
    closeControlContigencyDMT,
    controlContigencyDMTRecord,
    Search,
  } = useContext(ReportContext)

  const [dmtMovel, setDmtMovel] = useState(null)
  const [calculating, setCalculating] = useState(false)

  const visible = controlContigencyDMTRecord !== null
  const { FrenteID, CicloID, ControleHoraIDBascula, DistanciaVazioMetros } =
    controlContigencyDMTRecord || {}

  const handleClose = () => {
    setDmtMovel(null)
    closeControlContigencyDMT && closeControlContigencyDMT()
  }

  const handleCalculateDMTMovel = async () => {
    setCalculating(true)

    const result = await getCycleDMTMovable({ FrenteID })
    setCalculating(false)

    if (
      result?.message ===
      'report.incontingency.calc.dmt.cycle.movable.quantity.error'
    ) {
      openNotificationWithIcon(
        'error',
        formatMessage({
          id: 'report.incontingency.calc.dmt.cycle.movable.quantity.error',
        })
      )
    } else if (
      result?.message ===
      'report.incontingency.calc.dmt.cycle.movable.parameter.error'
    ) {
      openNotificationWithIcon(
        'error',
        formatMessage({
          id: 'report.incontingency.calc.dmt.cycle.movable.parameter.error',
        })
      )
    }
    if (result?.result) {
      setDmtMovel(result.result)
    } else {
      handleClose()
    }
  }

  const handleChangeToDMTMovel = async () => {
    setCalculating(true)

    const response = await fetch({
      Observacao: `${formatMessage({
        id: 'report.incontingency.calc.dmt.cycle.movable.title',
      })}`,
      CicloIDs: CicloID,
      ControleHorasBascula: ControleHoraIDBascula,
      EmptyDMT: DistanciaVazioMetros,
      FullDMT: dmtMovel,
      JustificativaID: -1,
    })

    if (response.message === 'report.incontingency.edit.cycle.batch.success') {
      openNotificationWithIcon(
        'success',
        formatMessage({
          id: 'report.incontingency.edit.dmt.cycle.movable',
        })
      )
    }
    setCalculating(false)
    Search()

    handleClose()
  }

  const modalTitle = (
    <Text>
      {formatMessage({
        id: 'report.incontingency.calc.dmt.cycle.movable.title',
      })}
      <Text style={{ fontSize: '20px' }}>{CicloID}</Text>{' '}
    </Text>
  )

  const modalFooter = [
    <Button
      key="cancel"
      loading={calculating}
      onClick={handleClose}
      className="button-layout-darkblue"
    >
      {formatMessage({ id: 'expressions.cancel' })}
    </Button>,
    <Button
      key="confirm"
      disabled={calculating || !dmtMovel}
      onClick={() => {
        handleChangeToDMTMovel()
      }}
      className="button-layout-darkblue"
    >
      {formatMessage({ id: 'expressions.yes' })}
    </Button>,
  ]

  const renderSpinOrResult = () => {
    if (calculating) {
      return <Spin />
    }
    return dmtMovel
      ? `${formatMessage({
          id: 'report.incontingency.calc.dmt.cycle.movable.calc.after',
        })} ${dmtMovel} m?`
      : `${formatMessage({
          id: 'report.incontingency.calc.dmt.cycle.movable.calc.before',
        })}`
  }

  return (
    <Modal
      title={modalTitle}
      open={visible}
      onCancel={handleClose}
      footer={modalFooter}
      width="550px"
    >
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Button
          key="calcular"
          onClick={handleCalculateDMTMovel}
          disabled={calculating}
          className="button-layout-darkblue"
          icon={<CalculatorOutlined />}
          style={{ marginRight: '30px' }} // Adiciona espaçamento abaixo do botão
        >
          {formatMessage({ id: 'expressions.calc' })}
        </Button>
        <Text type="warning" style={{ fontSize: '16px' }}>
          {renderSpinOrResult()}
        </Text>
      </div>
    </Modal>
  )
}
