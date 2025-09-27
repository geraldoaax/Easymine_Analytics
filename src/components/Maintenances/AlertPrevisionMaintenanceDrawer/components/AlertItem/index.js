import React from 'react'
import { Card, Col, Row } from 'antd'
import { formatMessage } from 'umi'
import { Left } from './Left'
import { Right } from './Right'
import { Button } from './Button'
import { Label } from './Label'
import styles from './index.less'

export const AlertItem = ({
  id,
  tag,
  service,
  value,
  target,
  quantity,
  onAccept,
  onReject,
}) => {
  const handleAccept = () => {
    onAccept && onAccept(id)
  }

  const handleReject = () => {
    onReject && onReject(id)
  }

  return (
    <Card className={styles.card}>
      <Row>
        <Left>
          <Label descriptionId="maintenance.alert.tag" value={tag} />
          <Label descriptionId="maintenance.alert.service" value={service} />
          <Label descriptionId="maintenance.alert.quantity" value={quantity} />
          <Label descriptionId="maintenance.alert.value" value={value} />
        </Left>
        <Right>
          <Button
            className={styles.accept}
            titleId="maintenance.alert.program"
            onClick={handleAccept}
          />
          <Button
            className={styles.reject}
            titleId="maintenance.alert.reject"
            onClick={handleReject}
          />
        </Right>

        {/* <Col style={{ flex: 1 }}>
          <div
            style={{ width: '100%', display: 'flex', flexDirection: 'column' }}
          >

          </div>
        </Col>
        <Col>
          <Row>
            <Button className={classNames(styles.button, styles.accept)}>
              Programar
            </Button>
            <Button className={classNames(styles.button, styles.reject)}>
              Rejeitar
            </Button>
          </Row>
        </Col> */}
      </Row>
    </Card>
  )
}
