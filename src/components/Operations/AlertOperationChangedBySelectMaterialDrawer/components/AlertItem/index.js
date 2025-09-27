
import React, { useMemo } from 'react'
import { formatMessage } from 'umi'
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
 * @param {Date|null} props.startDate 
 * @param {string} props.tagTransport
 * @param {string} props.tagCarga 
 * @param {string} props.origem
 * @param {string} props.destino
 * @param {string} props.material
 * @param {Date|null} props.dataAceiteEmbarcado 
 * @param {(id: string) => void} [props.onConfirm]
 * @returns {React.ReactElement | null}
 */
export const AlertItem = ({
  id,
  startDate,
  tagTransport,
  tagCarga,
  origem,
  destino,
  material,
  dataAceiteEmbarcado,
  onConfirm,
}) => {


  const formatedDate = useMemo(() => {
    return startDate ? moment.utc(startDate).format(getDefaultDateTimeFormat()) : ''
  }, [startDate])


  const formatedStatus = useMemo(() => {
    const data = dataAceiteEmbarcado ? moment.utc(dataAceiteEmbarcado).format(getDefaultDateTimeFormat()) : ''
    const msg = data.length > 0 ? 'alert.status.accepted' : 'alert.status.pending'
    const info = dataAceiteEmbarcado ? data : formatMessage({ id: 'alert.status.network.error' })

    return `${formatMessage({ id: msg })} (${info})`


  }, [dataAceiteEmbarcado])


  const handleAccept = () => {
    onConfirm && onConfirm(id)
  }

  return (
    <Card className={styles.card}>
      <Row>
        <Left>
          <Label descriptionId="alert.date" value={formatedDate} />
          <Label descriptionId="alert.tag.transport" value={tagTransport} />
          <Label descriptionId="alert.tag.carga" value={tagCarga} />
          <Label descriptionId="alert.origem" value={origem} />
          <Label descriptionId="alert.destino" value={destino} />
          <Label descriptionId="alert.material" value={material} />
          <Label descriptionId="alert.status" value={formatedStatus} valueColor={dataAceiteEmbarcado ? 'lime' : 'yellow'} />
        </Left>
        <Right>
          <Button
            className={styles.accept}
            titleId="alert.confirm"
            onClick={handleAccept}
          />
        </Right>
      </Row>
    </Card>
  )
}

