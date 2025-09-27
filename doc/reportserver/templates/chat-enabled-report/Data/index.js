import { Collapsable } from '@/components/Collapsable'
import { ReportServerView } from '@/components/ReportServerView'
import _ from 'lodash'
import { useContext } from 'react'
import { ReportContext } from '../Context/ReportContext'
import { SOURCE_DATA_URL } from '../Settings/Constants'
import { Container } from './components/Container'
import { TableContainer } from './components/TableContainer'

const filterParams = params => {
  return _.omitBy(params, _.isNil)
}

export const Data = () => {
  const appContext = useContext(ReportContext)
  const { getFilters, searchData, setLoading, setReportData } = appContext

  // Callback para capturar dados do relatório quando carregados
  const handleDataLoaded = data => {
    setReportData(data)
  }

  return (
    <div>
      <Collapsable titleId={'collapse.data'} open>
        <Container>
          <TableContainer>
            <ReportServerView
              reportPath={SOURCE_DATA_URL}
              reportParams={filterParams(getFilters())}
              search={searchData}
              isLoading={load => setLoading(load)}
              onDataLoaded={handleDataLoaded}
              usePagination
            />
          </TableContainer>
        </Container>
      </Collapsable>
    </div>
  )
}
