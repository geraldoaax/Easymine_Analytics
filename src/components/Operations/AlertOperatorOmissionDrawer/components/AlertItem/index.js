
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

// key={String(item.Id)}
// id={String(item.Id)}
// tag={item.Tag}
// startDate={item.DataHoraInicio}
// usuario={item.Operador}
// ocorrencia={item.Descricao}
// color={item.Cor}
// description={item.LigadoParado ? 'Ligado/Parado' : 'Sem atividade/movimento'}
// onConfirm={onConfirm}

/**
 * 
 * @param {Object} props
 * @param {string} props.id
 * @param {Date|null} props.startDate 
 * @param {string} props.tag  
 * @param {string} props.usuario
 * @param {string} props.ocorrencia  
 * @param {string} props.description   
 * @param {number} props.occurenceAlertId
 * @param {(id: string) => void} [props.onConfirm]
 * @returns {React.ReactElement | null}
 */
export const AlertItem = ({
  id,
  startDate,
  tag,
  usuario,
  ocorrencia,
  description,
  occurenceAlertId,
  onConfirm,
}) => {


  const formatedDate = useMemo(() => {
    return startDate ? moment.utc(startDate).format(getDefaultDateTimeFormat()) : ''
  }, [startDate])



  const handleAccept = () => {
    onConfirm && onConfirm(id, occurenceAlertId)
  }

  return (
    <Card className={styles.card}>
      <Row>
        <Left>
          <Label descriptionId="alert.date" value={formatedDate} />
          <Label descriptionId="infraction.alert.tag" value={tag} />
          <Label descriptionId="alert.description" value={description} />
          <Label descriptionId="alert.user" value={usuario} />
          <Label descriptionId="alert.occurrence" value={ocorrencia} />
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

