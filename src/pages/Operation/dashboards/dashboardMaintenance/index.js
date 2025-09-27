import { memo } from 'react'
import { formatMessage } from 'umi'

import BaseStructure from '@/components/Dashboard/BaseStructure'
import Charts from './components/Charts'
import Filters from './components/Filters'
import MaintenanceProvider from './contexts/MaintenanceContext'
import { TITLE_ID } from './Settings/Constants'

function DashboardMaintenance() {
  return (
    <MaintenanceProvider>
      <BaseStructure title={formatMessage({ id: TITLE_ID })}>
        <Filters />
        <Charts />
      </BaseStructure>
    </MaintenanceProvider>
  )
}

export default memo(DashboardMaintenance)
