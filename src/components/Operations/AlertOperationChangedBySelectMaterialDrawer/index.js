import React, { memo, useEffect, useState } from 'react'
import { Drawer, Empty, Typography } from 'antd'
import { ListAlert } from './components/AlertList'
import { formatMessage } from 'umi'
import { fetch, confirm, confirmAll } from './service/api'
import _ from 'lodash'
import { TSelectMaterialAlertItem } from './service/types'
import { TUseState } from '@/types'
import { openNotificationWithIcon } from '@/utils/notifications'
import { Button } from './components/AlertItem/Button'
import styles from './index.less'

const { Text } = Typography

/**
 * 
 * @param {Object} props
 * @param {boolean} [props.open=false]
 * @param {()=>void} [props.onClose]
 * @param {(count: number)=>void} [props.onChangeCount]
 * @returns {React.ReactElement | null}
 */
const AlertOperationChangedBySelectMaterialDrawer = ({
  open = false,
  onClose,
  onChangeCount,
}) => {
  /** @type {TUseState<TSelectMaterialAlertItem[]>} */
  const [data, setData] = useState([])
  const [page, setPage] = useState(1)
  const [maxPage, setMaxPage] = useState(1)

  const loadData = async () => {
    try {
      const response = await fetch({ page, perPage: 10 })

      const { data, total } = response

      // console.log('loadData', data, total, response)

      setMaxPage(Math.ceil((total || 0) / 10))

      if (_.isArray(data)) {
        onChangeCount && onChangeCount(total)
        setData(data)
        // if (data.length === 0) {
        //   handleClose()
        // }
      } else {
        onChangeCount && onChangeCount(0)
        setData([])
      }
    }
    catch (error) {
      console.error(error)
    }
  }


  /**
   * 
   * @param {number} id 
   * @returns {Promise<void>}
   */
  const handleConfirm = async id => {
    const response = await confirm(id)

    const message = response?.message || formatMessage({ id: 'alert.confirm.error' })

    if (message.includes('success')) {

      openNotificationWithIcon('success', formatMessage({ id: message }))
      setData(data.filter(item => item.ID !== id))
      return await loadData().catch(console.error)
    } else {
      openNotificationWithIcon('error', formatMessage({ id: message }))
    }
  }

  /**
   *    
   * @returns {Promise<void>}
   */
  const handleConfirmAll = async () => {
    const response = await confirmAll()

    const message = response?.message || formatMessage({ id: 'alert.confirm.error' })

    if (message.includes('success')) {

      openNotificationWithIcon('success', formatMessage({ id: message }))
      setData([])
      setMaxPage(0)
      setPage(1)
      return await loadData().catch(console.error)
    } else {
      openNotificationWithIcon('error', formatMessage({ id: message }))
    }
  }


  const Header = () => {
    return (
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span>{formatMessage({ id: 'operation.select.material.alert.title' })}</span>
        {data.length > 0 ? <Button
          titleId="alert.confirm.all"
          onClick={handleConfirmAll}
          className={styles.confirmAll}
        /> : null}
      </div>
    )
  }

  const PageControl = () => {

    const handlePrevPage = () => {
      setPage(Math.min(Math.max(page - 1, 1), maxPage))
    }

    const handleNextPage = () => {
      setPage(Math.min(Math.max(page + 1, 1), maxPage))
    }

    if (maxPage < 1) return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />

    return (
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Button
          titleId="alert.prev.page"
          onClick={handlePrevPage}
          className={styles.page}
        />
        <Text>{page}/{maxPage}</Text>
        <Button
          titleId="alert.next.page"
          onClick={handleNextPage}
          className={styles.page}
        />
      </div>
    )
  }


  useEffect(() => {
    loadData().catch(console.error)
    const id = setInterval(loadData, 30000)
    return () => clearInterval(id)
  }, [page])

  return (
    <Drawer
      title={<Header />}
      width={580}
      destroyOnClose
      onClose={onClose}
      open={open}
    >
      <PageControl />
      <ListAlert data={data} onConfirm={handleConfirm} />
    </Drawer>
  )
}

export default memo(AlertOperationChangedBySelectMaterialDrawer)
