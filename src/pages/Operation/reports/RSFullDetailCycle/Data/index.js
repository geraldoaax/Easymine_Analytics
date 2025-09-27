import { useContext } from 'react'
import { ReportContext } from '../Context/ReportContext'

import { Collapsable } from '@/components/Collapsable'

import { Container } from './components/Container'
import { TableContainer } from './components/TableContainer'
import { LoadingInfo } from './components/LoadingInfo'
import { ReportServerView } from '@/components/ReportServerView'
import { SOURCE_DATA_URL } from '../Settings/Constants'

export const Data = () => {
  const appContext = useContext(ReportContext)
  const { getFilters, searchData, setLoading } = appContext

  return (
    <div>
      {/* <LoadingInfo loading={loading} /> */}
      <Collapsable titleId={'collapse.data'} open>
        <Container>
          <TableContainer>
            <ReportServerView
              reportPath={SOURCE_DATA_URL}
              reportParams={getFilters()}
              search={searchData}
              isLoading={load => setLoading(load)}
              usePagination
            />
          </TableContainer>
        </Container>
      </Collapsable>
    </div>
  )
}
