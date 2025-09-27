//#region import do react, antd, dva e umi
import React, { memo, useState, useEffect } from 'react'
import { useSelector } from 'dva'
import { Col, Row, Tooltip, Typography } from 'antd'
import moment from 'moment'
import _ from 'lodash'
import styles from './index.less'
import { formatMessage } from 'umi'
//#endregion

import { ToolTwoTone, WarningTwoTone, WifiOutlined } from '@ant-design/icons'
const { Text } = Typography

const StyledText = ({
  text,
  strong = false,
  color = 'black',
  fontSize = '1rem',
}) => {
  return (
    <Row justify="center">
      <Text strong={strong} style={{ color, fontSize, paddingInline: 10 }}>
        {text}
      </Text>
    </Row>
  )
}

const ImageEquipmentState = ({ Cod }) => {
  if (Cod === null) {
    return <></>
  }
  if (Cod.includes('HM')) {
    return <ToolTwoTone twoToneColor="#9b2a23" />
  }

  if (Cod.includes('HO')) {
    return <WarningTwoTone twoToneColor="#fcaf16" />
  } else return <></>
}

//#region component
function EquipmentImageMap({
  EquipamentoID,
  TagPrefixo,
  TagNumero,
  Cheio = false,
  Online,
  Direcao,
  KM = 0,
  DataInicio,
  Operador,
  OcorrenciaDescricao,
  OcorrenciaDataHoraInicio,
  UltimaLocalizacao,
  Cod = 'HNA',
  Destino,
  Origem,
  Horimetro,
  Atividade,
  TagPrefixoCarga,
  TagNumeroCarga,
  Alocado,
  UltimaAtualizacao,
}) {
  const { data } = useSelector(state => state.image)

  const [urlImg, setUrlImg] = useState('/images/3d/equipment-CM-enabled-3d.png')
  //#region  const
  const ImageEquipment = () => {
    return <img {...aditionalProps} />
  }

  useEffect(() => {
    console.log('UltimaAtualizacao.imageMap', UltimaAtualizacao)
  }, [UltimaAtualizacao])

  //#endregion onError={addDefaultSrc}

  const aditionalProps = _.extend({
    style: {
      transform: `rotate(${Direcao ||
        _.get(UltimaLocalizacao, 'Direcao', 0)}deg)`,
      // '-webkit-animation': 'spin 4s linear infinite',
      animation: 'spin 4s linear infinite',
    },
    alt: EquipamentoID,
    src: urlImg,
    width: 23,
  })

  function addDefaultSrc(ev) {
    ev.target.src = `/images/Map/equipment-CR-${Online ? 'en' : 'dis'}abled.png`
  }

  async function GetData() {
    if (EquipamentoID !== 0) {
      if (_.isArray(data)) {
        if (Cheio === false) {
          if (Online === true) {
            //#region  MAP-EMPTY-ONLINE tipo de imagem quando o equipamento está Online e Vazio
            const result = data.filter(
              item =>
                item.RefID == EquipamentoID && item.Tipo == 'MAP-EMPTY-ONLINE'
            )
            const url = _.get(result[0], 'UrlImg')
            setUrlImg(`/images/Map/${url}`)
            //#endregion
          } else {
            //#region  MAP-EMPTY-OFFLINE tipo de imagem quando o equipamento está offline e vazio
            const result = data.filter(
              item =>
                item.RefID == EquipamentoID && item.Tipo == 'MAP-EMPTY-OFFLINE'
            )
            const url = _.get(result[0], 'UrlImg')
            setUrlImg(`/images/Map/${url}`)
            //#endregion
          }
        } else {
          if (Online === true) {
            //#region  MAP-FULL-ONLINE tipo de imagem quando o equipamento está Online e cheio
            const result = data.filter(
              item =>
                item.RefID == EquipamentoID && item.Tipo == 'MAP-FULL-ONLINE'
            )
            const url = _.get(result[0], 'UrlImg')

            setUrlImg(`/images/Map/${url}`)
            //#endregion
          } else {
            //#region  MAP-FULL-OFFLINE tipo de imagem quando o equipamento está offline e cheio
            const result = data.filter(
              item =>
                item.RefID == EquipamentoID && item.Tipo == 'MAP-FULL-OFFLINE'
            )
            const url = _.get(result[0], 'UrlImg')
            setUrlImg(`/images/Map/${url}`)
            //#endregion
          }
        }
      }
    } else {
    }
  }

  function handleEquipment() {
    // dispatch(openMessages(EquipamentoID));
  }

  //#region  effects

  useEffect(() => {
    GetData()
  })
  //#endregion

  return (
    <Tooltip
      placement="bottom"
      overlayStyle={{ maxWidth: '800px' }}
      title={
        <div>
          <ul>
            <li>
              <strong>
                {TagPrefixo}-{TagNumero}
              </strong>
            </li>
            <li>
              <strong>
                {formatMessage({ id: 'mapEquipment.label.occurrence' })}:
              </strong>
              {OcorrenciaDescricao}
              <strong>
                {' '}
                {formatMessage({ id: 'mapEquipment.label.since' })}:{' '}
              </strong>
              {OcorrenciaDescricao ? (
                <>{`${moment(OcorrenciaDataHoraInicio).format('L')} ${moment(
                  OcorrenciaDataHoraInicio
                ).format('LTS')}`}</>
              ) : (
                'not'
              )}
            </li>
            <li>
              <strong>
                {formatMessage({ id: 'mapEquipment.label.operator' })}:{' '}
              </strong>
              {Operador
                ? Operador
                : formatMessage({ id: 'mapEquipment.label.noOperator' })}
            </li>
            <li>
              <strong>
                {formatMessage({ id: 'mapEquipment.label.hourmeter' })}:{' '}
              </strong>
              {Horimetro}
            </li>

            {TagPrefixoCarga && (
              <li>
                <strong>
                  {formatMessage({ id: 'mapEquipment.label.loadingmachine' })}:{' '}
                </strong>
                {TagPrefixoCarga}-{TagNumeroCarga}
              </li>
            )}
            {Atividade ? (
              <>
                <li>
                  <strong>
                    {formatMessage({ id: 'mapEquipment.label.activity' })}:{' '}
                  </strong>
                  {Atividade}
                </li>
                <li>
                  <strong>
                    {formatMessage({ id: 'mapEquipment.label.allocatedSince' })}
                    :
                  </strong>
                  {Atividade ? (
                    <>{`${moment(DataInicio).format('L')} ${moment(
                      DataInicio
                    ).format('LTS')}`}</>
                  ) : (
                    'not'
                  )}
                </li>
                {Origem && (
                  <li>
                    <strong>
                      {' '}
                      {formatMessage({ id: 'mapEquipment.label.source' })}:{' '}
                    </strong>
                    {Origem}
                  </li>
                )}
                {Destino && (
                  <li>
                    <strong>
                      {formatMessage({ id: 'mapEquipment.label.destination' })}:{' '}
                    </strong>
                    {Destino}
                  </li>
                )}
              </>
            ) : (
              <li>
                <strong>
                  {formatMessage({ id: 'mapEquipment.label.noActivity' })}{' '}
                </strong>
              </li>
            )}

            {UltimaAtualizacao && (
              <li>
                <strong>
                  {formatMessage({ id: 'mapEquipment.label.lastUpdate' })}:{' '}
                </strong>
                {UltimaAtualizacao}
              </li>
            )}
          </ul>
        </div>
      }
    >
      <div
        style={{
          textAlign: 'center',
          cursor: 'pointer',
        }}
        onClick={handleEquipment}
      >
        <div className={styles.glass}>
          <ImageEquipmentState Cod={Cod} />
          <Row>
            <WifiOutlined
              style={{
                color: Online ? '#00f00f' : '#909099',
                paddingTop: 5,
                paddingLeft: 5,
              }}
            />

            <StyledText
              text={`${TagPrefixo}-${TagNumero}`}
              strong
              color={'#ddd'}
            />
            {/* <StyledText text={`${_.ceil(KM, 0)} km/h`} strong />
            <StyledText text={UltimaAtualizacao} strong /> */}
          </Row>
        </div>
      </div>
      <ImageEquipment />
    </Tooltip>
  )
}
//#endregion

// const isEqual = (prev, next) => {
//   const hasChanged =
//     prev.Online !== next.Online ||
//     prev.Direcao !== next.Direcao ||
//     prev.KM !== next.KM ||
//     prev.OcorrenciaDescricao !== next.OcorrenciaDescricao ||
//     prev.Operador !== next.Operador ||
//     prev.Atividade !== next.Atividade
//   return !hasChanged
// }

//#region export component
// export default memo(EquipmentImageMap, isEqual)
export default EquipmentImageMap
//#endregion
