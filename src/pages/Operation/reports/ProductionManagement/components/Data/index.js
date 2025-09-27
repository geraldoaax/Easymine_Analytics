import { useContext } from 'react'
import Daily from '../Daily'
import Monthly from '../Monthly'
import Charts from '../Charts'
import { ReportContext } from '../../Context/ReportContext'
import { EmptyData } from '../EmptyData'

function Data() {
  const { monthlyFullData } = useContext(ReportContext)

  if (!monthlyFullData.length) return <EmptyData />
  return (
    <>
      <Daily />
      <Monthly />
      <Charts />
    </>
  )
}

export default Data
