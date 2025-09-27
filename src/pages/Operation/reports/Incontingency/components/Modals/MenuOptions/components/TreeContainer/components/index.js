import React, { useContext,} from 'react'
import TreeChangeDTM from './TreeChangeDTM'
import TreeChangeMass from './TreeChangeMass'
import TreeDisregard from './TreeDisregard'
import TreeActivity from './TreeActivity'
import TreeLoadingAndDumpingPoint from './TreeLoadingAndDumpingPoint'

import { ReportContext } from '@/pages/Operation/reports/Incontingency/Context/ReportContext'

export function TreeContainer({ onClose }) {
  const appcontext = useContext(ReportContext)
  return (
    <div >
      <TreeChangeDTM onClose={onClose} />
      <TreeChangeMass onClose={onClose} />
      {!appcontext.disregardCycle && <TreeDisregard onClose={onClose} />}
      <TreeActivity onClose={onClose} />
      { appcontext?.selectedRowKeys.length <= 15 && <TreeLoadingAndDumpingPoint onClose={onClose} />}
    </div>
  )
}
