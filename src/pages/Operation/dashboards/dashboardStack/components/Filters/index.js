import { memo, useContext } from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'

import AntSubmitButton from '@/components/Dashboard/FormInputs/AntSubmitButton'

import { StackContext } from '../../contexts/StackContext'

function Filters() {
  const appContext = useContext(StackContext)
  const { Search, loading, resetData, data } = appContext

  async function filterClear() {
    if (!loading) {
      await resetData()
    }
  }

  return (
    <div className={styles.filters}>
      <AntSubmitButton
        text={!data ? 'buttom.Search' : 'expressions.refresh'}
        textLoading={'buttom.SearchLoading'}
        onClick={Search}
        loading={loading}
      />

      <div className={styles.resetButton}>
        <a onClick={filterClear}>
          {formatMessage({ id: 'dashboard.filter.clear' })}
        </a>
      </div>
    </div>
  )
}

export default memo(Filters)
