import { memo } from 'react'
import { formatMessage } from 'umi'

import BaseStructure from '@/components/Dashboard/BaseStructure'
import Charts from './components/Charts'
import Filters from './components/Filters'
import OperationalIndexProvider from './contexts/OperationalIndexContext'
import { TITLE_ID } from './Settings/Constants'

function DashboardOperationalIndex() {
  return (
    <OperationalIndexProvider>
      <BaseStructure title={formatMessage({ id: TITLE_ID })}>
        <Filters />
        <Charts />
      </BaseStructure>
    </OperationalIndexProvider>
  )
}

export default memo(DashboardOperationalIndex)
