import { memo } from 'react'
import { formatMessage } from 'umi'

import TabStructure from '@/components/Dashboard/TabStructure'
import TotalCharts from './components/TotalCharts'
import MensalCharts from './components/MensalCharts'
import ShiftCharts from './components/ShiftCharts'
import Filters from './components/Filters'
import MovementsProvider from './contexts/MovementsContext'
import { TITLE_ID } from './Settings/Constants'

function DashboardMovements() {
  return (
    <MovementsProvider>
      <TabStructure
        title={formatMessage({ id: TITLE_ID })}
        tabs={[
          {
            title: formatMessage({ id: 'dashboard.movements.total' }),
            component: (
              <>
                <Filters />
                <TotalCharts />
              </>
            ),
          },
          {
            title: formatMessage({ id: 'dashboard.movements.equipments' }),
            component: (
              <>
                <Filters />
                <MensalCharts />
              </>
            ),
          },
          {
            title: formatMessage({ id: 'dashboard.movements.trips' }),
            component: (
              <>
                <Filters />
                <ShiftCharts />
              </>
            ),
          },
        ]}
      />
    </MovementsProvider>
  )
}

export default memo(DashboardMovements)
