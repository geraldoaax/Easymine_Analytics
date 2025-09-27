import { memo } from 'react'
import { formatMessage } from 'umi'

import BaseStructure from '@/components/Dashboard/BaseStructure'
import Charts from './components/Charts'
import Filters from './components/Filters'
import OperationalControlProvider from './Context/OperationalControlContext'
import { TITLE_ID } from './Settings/Constants'

function DashboardOperationalControl() {
  return (
    <OperationalControlProvider>
      <BaseStructure title={formatMessage({ id: TITLE_ID })}>
        <Filters />
        <Charts />
      </BaseStructure>
    </OperationalControlProvider>
  )
}

export default memo(DashboardOperationalControl)
