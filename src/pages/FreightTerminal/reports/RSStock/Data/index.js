import { useContext, useEffect } from 'react'
import { ReportContext } from '../Context/ReportContext'
import { Collapsable } from '@/components/Collapsable'
import { Container } from './components/Container'
import { TableContainer } from './components/TableContainer'
import { ReportServerView } from '@/components/ReportServerView'
import { SOURCE_DATA_URLS } from '../Settings/Constants'

const filterParams = (params) => {
  return _.omitBy(params, _.isNil)
}


export const Data = () => {
  const appContext = useContext(ReportContext)
  const {
    getFilters,
    searchData,
    setLoading,
    reportTypeMode,
  } = appContext

  useEffect(() => {
    console.log('SOURCE_DATA_URLS[reportTypeMode]', reportTypeMode, Object.keys(SOURCE_DATA_URLS), SOURCE_DATA_URLS[reportTypeMode]);
  }, [reportTypeMode])


  return (
    <div>
      <Collapsable titleId={'collapse.data'} open>
        <Container>
          <TableContainer>
            <ReportServerView
              reportPath={SOURCE_DATA_URLS[reportTypeMode]}
              reportParams={filterParams(getFilters())}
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
