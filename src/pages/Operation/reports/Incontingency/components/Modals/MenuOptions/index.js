// #region import do react, antd, dva e umi
import React, { useContext, useEffect, useState } from 'react'
import { Modal } from 'antd'
import { formatMessage } from 'umi'
import { TreeContainer } from './components/TreeContainer/components'
import { ReportContext } from '@/pages/Operation/reports/Incontingency/Context/ReportContext'

function MenuOptions() {
  const appcontext = useContext(ReportContext)

  const visible = !!appcontext.moVisible

  useEffect(() => {}, [visible])

  const OnClose = () => {
    appcontext.closeModalOptions()
  }

  function OnCancel() {
    // Adicionado para manter a animação
    setTimeout(async () => {
      OnClose()
    }, 100)
  }

  return (
    <Modal
      //   centered
      title={formatMessage({ id: 'report.menu.options.edit.title' })}
      onCancel={OnCancel}
      width={400}
      footer={null}
      open={visible}
    >
      <TreeContainer onClose={OnClose} />
    </Modal>
  )
}

export default MenuOptions
