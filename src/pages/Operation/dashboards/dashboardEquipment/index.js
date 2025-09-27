import { memo } from 'react'
import { formatMessage } from 'umi'

import TabStructure from '@/components/Dashboard/TabStructure'
import TransportCharts from './components/TransportCharts'
import CargoCharts from './components/CargoCharts'
import InfraCharts from './components/InfraCharts'
import Filters from './components/Filters'
import EquipmentsProvider from './contexts/EquipmentContext'
import { TITLE_ID } from './Settings/Constants'

function DashboardEquipments() {
  return (
    <EquipmentsProvider>
      <TabStructure
        title={formatMessage({ id: TITLE_ID })}
        tabs={[
          {
            title: formatMessage({
              id: 'dashboard.equipament.title.transport',
            }),
            component: (
              <>
                <Filters />
                <TransportCharts />
              </>
            ),
          },
          {
            title: formatMessage({ id: 'dashboard.equipament.title.cargo' }),
            component: (
              <>
                <Filters />
                <CargoCharts />
              </>
            ),
          },
          {
            title: formatMessage({
              id: 'dashboard.equipament.title.infrastructure',
            }),
            component: (
              <>
                <Filters />
                <InfraCharts />
              </>
            ),
          },
        ]}
      />
    </EquipmentsProvider>
  )
}

export default memo(DashboardEquipments)
