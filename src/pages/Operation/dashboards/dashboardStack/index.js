import { memo } from 'react'
import { formatMessage } from 'umi'

import BaseStructure from '@/components/Dashboard/BaseStructure'
import Charts from './components/Charts'
import Filters from './components/Filters'
import StackProvider from './contexts/StackContext'
import { TITLE_ID } from './Settings/Constants'

function DashboardStack() {
  return (
    <StackProvider>
      <BaseStructure title={formatMessage({ id: TITLE_ID })}>
        <Filters />
        <Charts />
      </BaseStructure>
    </StackProvider>
  )
}

export default memo(DashboardStack)
