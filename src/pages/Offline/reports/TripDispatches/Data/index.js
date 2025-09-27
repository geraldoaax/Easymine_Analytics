import { useContext } from 'react'
import { ReportContext } from '../Context/ReportContext'
import { Xls } from '@/components/GlobalHeader/ReportExportAlert/components/Xls'
import { Collapsable } from '@/components/Collapsable'
import { Toolbar } from './components/Toolbar'
import { Container } from './components/Container'
import { TableContainer } from './components/TableContainer'
import { LoadingInfo } from './components/LoadingInfo'
import { ReportServerView } from '@/components/ReportServerView'
import { SOURCE_DATA_URL } from '../settings/Constants'

import { useSelector } from 'dva'
import { formatMessage } from 'umi'

export const Data = () => {
  const appContext = useContext(ReportContext)
  const {
    getFilters,
    searchData,
    setLoading,
    imperativeFiltersValues,
  } = appContext
  const currentUser = useSelector(state => state.user.currentUser)
  const userID = currentUser.UsuarioID

  return (
    <div>
      {/* <LoadingInfo loading={loading} /> */}
      <Collapsable titleId={'collapse.data'} open>
        <Container>
          <Toolbar>
            <Xls
              description={formatMessage({
                id: 'report.title.export.TripDispatchEntry',
              })}
              type={'TripDispatchEntry'}
              parameters={{
                dateStart: imperativeFiltersValues.dateStart,
                dateEnd: imperativeFiltersValues.dateEnd,
                ...getFilters(),
              }}
            />
          </Toolbar>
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
