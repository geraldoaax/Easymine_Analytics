import React from 'react'

import { Collapsable } from '@/components/Collapsable'
import { TableContainer } from '../TableContainer'
import IndicatorsGoals from './IndicatorsGoals'
import styles from './index.less'

const Monthly = () => {
  return (
    <div className={styles.container}>
      <Collapsable titleId="productionManagement.collapse.monthly" open>
        <TableContainer>
          <IndicatorsGoals />
        </TableContainer>
      </Collapsable>
    </div>
  )
}

export default Monthly
