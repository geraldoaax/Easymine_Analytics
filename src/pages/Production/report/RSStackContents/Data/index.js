import { useContext } from 'react'
import { ReportContext } from '../Context/ReportContext'
// import { Xls } from '@/components/GlobalHeader/ReportExportAlert/components/Xls'
import { Collapsable } from '@/components/Collapsable'
import { Toolbar } from './components/Toolbar'
import { Container } from './components/Container'
import { TableContainer } from './components/TableContainer'
// import { LoadingInfo } from './components/LoadingInfo'
import { ReportServerView } from '@/components/ReportServerView'
import { SOURCE_DATA_URL } from '../Settings/Constants'
// import { formatMessage } from 'umi'

export const Data = () => {
  const appContext = useContext(ReportContext)
  const {
    getFilters,
    searchData,
    setLoading,
    // imperativeFiltersValues,
  } = appContext
  // const { dateStart, dateEnd } = imperativeFiltersValues

  return (
    <div>
      {/* <LoadingInfo loading={loading} /> */}
      <Collapsable titleId={'collapse.data'} open>
        <Container>
          <Toolbar>
            {/* <Xls
              description={formatMessage({
                id: 'report.title.rSProductionWithContents',
              })}
              type={'ProductionWithContentsFull'}
              parameters={{
                dateStart,
                dateEnd,
                ...getFilters({ replaceNulls: false }),
              }}
            /> */}
          </Toolbar>
          <TableContainer>
            <ReportServerView
              reportPath={SOURCE_DATA_URL}
              reportParams={getFilters({ noDates: true })}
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
