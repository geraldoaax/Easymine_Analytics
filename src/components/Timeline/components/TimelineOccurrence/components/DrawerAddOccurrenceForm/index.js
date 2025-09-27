/* eslint-disable no-nested-ternary */
// #region import do react, antd, dva e umi
import React, { memo, useContext, useState, useEffect } from 'react'
import { Input, DatePicker, notification, Drawer, Form } from 'antd'
import { formatMessage } from 'umi'
import _ from 'lodash'
import moment from 'moment'
// #endregion

// #region import do ContextApi
import { OccurrenceContext } from '@/components/Timeline/components/TimelineOccurrence/contexts/OccurrenceContext'
// #endregion

// #region import dos components
import FomrAddOccurrence from '@/components/Timeline/components/TimelineOccurrence/components/FomrAddOccurrence'
// #endregion

// #region styles
import styles from './index.less'
// #endregion

// #region component
function DrawerAddOccurrenceForm() {
  // #region ContextApi
  const appcontext = useContext(OccurrenceContext)
  // #endregion

  // #region  const
  const [loading, setLoading] = useState(false)
  const { TextArea } = Input
  const [idEquip, setIdEquip] = useState(false)
  // #endregion

  // #region functions
  function handleCancel() {
    appcontext.updateVisibleModalAddOccurrence(null)
  }
  // #endregion

  // #region useeffects
  useEffect(() => {
    if (appcontext.visibleModalAddOccurrence === true) {
      setIdEquip(appcontext.record)
    }
  }, [appcontext.visibleModalAddOccurrence])
  // #endregion

  return (
    <Drawer
      title={formatMessage({ id: 'occurrence.modal.addOccurrence' })}
      open={appcontext.visibleModalAddOccurrence}
      onClose={handleCancel}
      placement="right"
      key="right"
      destroyOnClose={true}
    >
      <FomrAddOccurrence equipmentID={idEquip} onClose={handleCancel} />
    </Drawer>
  )
}
// #endregion

// #region export component
export default memo(DrawerAddOccurrenceForm)
// #endregion
