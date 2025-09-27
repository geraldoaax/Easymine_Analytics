import React, { memo, useEffect, useState } from 'react'
import { Drawer } from 'antd'
import { ListAlert } from './components/AlertList'
import { formatMessage, history } from 'umi'
import { accept, fetch, reject } from './service/api'
import _ from 'lodash'
import { ConfirmYesNo } from '@/components/Dialogs/ConfirmYesNo'

const sample = [
  { id: 1, tag: 'CMB-9999', service: 'LUBRIFICAÇÂO', quantity: '1000 km' },
  {
    id: 2,
    tag: 'tag 2',
    service: 'Manutenção Preventiva',
    quantity: '2000 km',
  },
  {
    id: 3,
    tag: 'tag 3',
    service: 'Manutenção Preventiva',
    quantity: '3000 km',
  },
  {
    id: 4,
    tag: 'tag 4',
    service: 'Manutenção Corretiva',
    quantity: '4000 km',
  },
  {
    id: 5,
    tag: 'tag 5',
    service: 'Manutenção Corretiva',
    quantity: '5000 km',
  },
]

const AlertPrevisionMaintenanceDrawer = ({
  open = false,
  onClose,
  onChangeCount,
}) => {
  const [data, setData] = useState([])

  const loadData = async () => {
    const response = await fetch()

    if (_.isArray(response)) {
       onChangeCount && onChangeCount(response.length)
       setData(response)
       if (response.length === 0) {
         handleClose()
       }
     } else {
       onChangeCount && onChangeCount(0)
       setData([])
     }
  }

  const navigate = path => {
    history.push(path || '/')
  }

  const handleClose = () => {
    setTimeout(() => {
      onClose && onClose()
    }, 100)
  }

  const handleAccept = async id => {
    await accept(id)
    loadData()
    navigate('/dashboard/optional/maintenance/controls/MaintenanceSchedule')
    handleClose()
  }

  const handleReject = async id => {
    const yes = await ConfirmYesNo(
      formatMessage({ id: 'maintenance.alert.reject.confirm' }),
      formatMessage({ id: 'maintenance.alert.reject.confirm.description' })
    )

    if (!yes) return
    await reject(id)
    loadData()
  }

  useEffect(() => {
    loadData().catch(console.error)
    const id = setInterval(loadData, 30000)
    return () => clearInterval(id)
  }, [])

  return (
    <Drawer
      title={formatMessage({ id: 'maintenance.alert.title' })}
      width={580}
      destroyOnClose
      onClose={onClose}
      open={open}
    >
      <ListAlert data={data} onAccept={handleAccept} onReject={handleReject} />
    </Drawer>
  )
}

export default memo(AlertPrevisionMaintenanceDrawer)
