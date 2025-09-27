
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
 * @param {string} props.tag
 * @param {string} props.local
 * @param {boolean} props.carga
 * @param {string} props.usuario
 * @param {string} props.ocorrencia 
 * @param {(id: string) => void} [props.onConfirm]
 * @returns {React.ReactElement | null}
 */
export const AlertItem = ({
  id,
  startDate,
  tag,
  local,
  carga,
  usuario,
  ocorrencia,
  ocorrenciaTipoID,
  onConfirm,
}) => {


  const formatedDate = useMemo(() => {
    return startDate ? moment.utc(startDate).format(getDefaultDateTimeFormat()) : ''
  }, [startDate])

  const operationType = useMemo(() => {
    if (ocorrenciaTipoID === -16) {
      return formatMessage({ id: carga ? 'alert.source' : 'alert.wagon' })
    }
    return ''
  }, [carga, ocorrenciaTipoID])


  const handleAccept = () => {
    onConfirm && onConfirm(id)
  }

  return (
    <Card className={styles.card}>
      <Row>
        <Left>
          <Label descriptionId="alert.date" value={formatedDate} />
          <Label descriptionId="infraction.alert.tag" value={tag} />
          <Label descriptionId="alert.local" value={local} />
          <Label descriptionId="alert.user" value={usuario} />
          <Label descriptionId="alert.occurrence" value={ocorrencia} />
          {(ocorrenciaTipoID === -16) ? <Label descriptionId="alert.loading.type" value={operationType} /> : null}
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

