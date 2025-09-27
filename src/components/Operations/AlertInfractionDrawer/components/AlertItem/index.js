
import React, { useMemo } from 'react'
import { Card, Row } from 'antd'
import { Left } from './Left'
import { Right } from './Right'
import { Button } from './Button'
import { Label } from './Label'
import styles from './index.less'
import moment from 'moment'
import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'


/**
 * 
 * @param {Object} props
 * @param {string} props.id
 * @param {string} props.tag
 * @param {Date} props.startDate
 * @param {string} props.occurrence
 * @param {string} props.operator
 * @param {number} props.speed
 * @param {string} props.duration
 * @param {(id: string) => void} [props.onConfirm]
 * @returns {React.ReactElement | null}
 */
export const AlertItem = ({
  id,
  tag,
  startDate,
  occurrence,
  operator,
  speed,
  duration,
  onConfirm,
}) => {


  const formatedDate = useMemo(() => {
    return moment.utc(startDate).format(getDefaultDateTimeFormat())
  }, [startDate])

  const formatedSpeed = useMemo(() => {
    return `${speed} km/h`
  }, [speed])

  const handleAccept = () => {
    onConfirm && onConfirm(id)
  }

  return (
    <Card className={styles.card}>
      <Row>
        <Left>
          <Label descriptionId="infraction.alert.date" value={formatedDate} />
          <Label descriptionId="infraction.alert.opeator" value={operator} />
          <Label descriptionId="infraction.alert.tag" value={tag} />
          <Label descriptionId="infraction.alert.occurrence" value={occurrence} />
          <Label descriptionId="infraction.alert.speed" value={formatedSpeed} valueColor='red' />
          <Label descriptionId="infraction.alert.duration" value={duration} />
        </Left>
        <Right>
          <Button
            className={styles.accept}
            titleId="infraction.alert.confirm"
            onClick={handleAccept}
          />
        </Right>
      </Row>
    </Card>
  )
}

