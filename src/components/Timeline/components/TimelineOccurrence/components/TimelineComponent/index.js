/* eslint-disable no-nested-ternary */
// #region import do react, antd, dva e umi
import React, { memo, useContext, useEffect } from 'react'
import { ClockCircleOutlined } from '@ant-design/icons'
import { Timeline, notification, Typography } from 'antd'
import { formatMessage } from 'umi'
import moment from 'moment'
import { standardizationWords } from '@/utils/string'
// #endregion

// #region import do ContextApi
import { OccurrenceContext } from '@/components/Timeline/components/TimelineOccurrence/contexts/OccurrenceContext'
// #endregion

// #region import dos styles
import styles from './index.less'
// #endregion

const { Text } = Typography

// #region component
function TimelineComponent(props) {
  // #region ContextApi
  const appcontext = useContext(OccurrenceContext)
  // #endregion

  // #region const
  const {
    ControleHoraID,
    Cod,
    Descricao,
    Nome,
    DataHoraInicio,
    Horímetro,
  } = props.data
  const { index } = props

  const openNotificationWithIcon = (
    type,
    returnMenssage,
    returnDescription
  ) => {
    notification[type]({
      message: returnMenssage,
      description: returnDescription,
    })
  }

  useEffect(() => {
    if (index === 0) {
      appcontext.setLastOcorrence(props)
    }
  }, [])

  const title = (
    <>
      {Cod.slice(0, 2) === 'HM' ? (
        index === 0 ? (
          <ClockCircleOutlined style={{ fontSize: '16px', color: 'red' }} />
        ) : null
      ) : Cod.slice(0, 2) === 'HT' ? (
        index === 0 ? (
          <ClockCircleOutlined style={{ fontSize: '16px', color: '#00a854' }} />
        ) : null
      ) : index === 0 ? (
        <ClockCircleOutlined style={{ fontSize: '16px', color: 'yellow' }} />
      ) : null}
    </>
  )

  const infos = (
    <>
      <Text strong>{Cod}</Text>
      <br />
      <Text strong>
        {`${moment.utc(DataHoraInicio).format('L')} ${moment
          .utc(DataHoraInicio)
          .format('LTS')}`}
      </Text>
      <br />

      <Text
        style={{
          fontSize: '18px',
        }}
      >{`${Descricao ? Descricao.toUpperCase() : ''}`}</Text>
      <br />
      <Text>{`${Nome ? Nome : ''}`}</Text>
      <br />
      <Text>{`${formatMessage({
        id: 'occurrence.label.hourmeter',
      })}: ${Horímetro || ''}`}</Text>

      {/* <>


        <p className={styles.hightlight}>{Cod}</p>
        <p className={styles.hightlight}>
          {moment.utc(DataHoraInicio).format('L')}{' '}
          {moment.utc(DataHoraInicio).format('LTS')}
        </p>
        <p>{`${
          Descricao ? standardizationWords(Descricao).substring(25, 0) : ''
        }...`}</p>
        <p>{`${Nome ? standardizationWords(Nome).substring(25, 0) : ''}...`}</p>
        <p>{`${formatMessage({
          id: 'occurrence.label.hourmeter',
        })}: ${Horímetro || ''}`}</p>
      </> */}
    </>
  )
  // #endregion

  // #region functions
  async function actionTimelineITem(params) {
    if (index === 0) {
      openNotificationWithIcon(
        'warning',
        formatMessage({ id: 'occurrence.updateCurrent.warning' })
      )
    } else if (appcontext.visibleModalUpdateOccurrence === false) {
      await appcontext.updateVisibleModalUpdateOccurrence(params)
    }
  }
  // #endregion

  return (
    <Timeline.Item
      key={ControleHoraID}
      className={styles.timelineItem}
      onClick={() => actionTimelineITem(props.data)}
      dot={index === 0 ? title : null}
    >
      {infos}
    </Timeline.Item>
  )
}
// #endregion

// #region export component
export default memo(TimelineComponent)
// #endregion
