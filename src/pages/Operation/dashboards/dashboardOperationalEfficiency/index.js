import { memo } from 'react'
import { formatMessage } from 'umi'

import BaseStructure from '@/components/Dashboard/BaseStructure'
import Charts from './components/Charts'
import Filters from './components/Filters'
import OperationalEfficiencyProvider from './contexts/OperationalEfficiencyContext'
import { TITLE_ID } from './Settings/Constants'

const DashboardOperationalEfficiency = () => {
  return (
    <OperationalEfficiencyProvider>
      <BaseStructure title={formatMessage({ id: TITLE_ID })}>
        <Filters />
        <Charts />
      </BaseStructure>
    </OperationalEfficiencyProvider>
  )
}

export default memo(DashboardOperationalEfficiency)
