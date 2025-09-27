/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable no-nested-ternary */
// #region import do react, antd, dva e umi
import { memo, useContext, useState, useEffect } from 'react'
import { Modal } from 'antd'
import { formatMessage } from 'umi'
import _ from 'lodash'
// #endregion

// #region import do ContextApi
import { OccurrenceContext } from '@/components/Timeline/components/TimelineOccurrence/contexts/OccurrenceContext'
// #endregion

// #region import dos components
import FomrAddOccurrence from '@/components/Timeline/components/TimelineOccurrence/components/FomrAddOccurrence'
// #endregion

// #region styles
// #endregion

// #region component
function ModalAddOccurrenceForm() {
  // #region ContextApi
  const appcontext = useContext(OccurrenceContext)
  // #endregion

  // #region  const
  const [loading, setLoading] = useState(false)
  const [idEquip, setIdEquip] = useState(false)
  const [visibleModal, setVisibleModal] = useState(false)
  // #endregion

  // #region functions
  async function handleCancel() {
    setLoading(true)
    await appcontext.updateVisibleModalAddOccurrence(null)
    setLoading(false)
  }
  // #endregion

  // #region useeffects
  useEffect(() => {
    setVisibleModal(appcontext.visibleModalAddOccurrence)
  }, [appcontext.visibleModalAddOccurrence])

  useEffect(() => {
    if (_.isNumber(appcontext.record)) {
      setIdEquip(appcontext.record)
    } else {
      setVisibleModal(false)
    }
  }, [appcontext.record])
  // #endregion

  return (
    <Modal
      width={370}
      title={formatMessage({ id: 'occurrence.modal.addOccurrence' })}
      open={visibleModal}
      destroyOnClose
      footer={null}
      onCancel={handleCancel}
    >
      <FomrAddOccurrence equipmentID={idEquip} />
    </Modal>
  )
}
// #endregion

// #region export component
export default memo(ModalAddOccurrenceForm)
// #endregion
