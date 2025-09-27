/* eslint-disable eslint-comments/disable-enable-pair */
/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable react/require-default-props */
import React, { memo } from 'react';
import moment from 'moment';
import { Tooltip } from 'antd';
import _ from 'lodash';
import { useDispatch } from 'dva';

function Equipment({
  EquipamentoID,
  TagPrefixo,
  TagNumero,
  // Imagem,
  UltimaLocalizacao,
  Img,
  OcorrenciaDescricao,
  Operador,
  DataInicio,
  Online,
  Direcao,
  KM = 0,
}) {
  const dispatch = useDispatch();

  const aditionalProps = _.extend(
    {
      style: {
        transform: `rotate(${Direcao || _.get(UltimaLocalizacao, 'Direcao', 0)}deg)`,
        // '-webkit-animation': 'spin 4s linear infinite',
        animation: 'spin 4s linear infinite',
      },
      src: `/images/Map/equipment-${TagPrefixo}-${Online ? 'en' : 'dis'}abled.png`,
      width: 16,
    },
    Img,
  );

  function addDefaultSrc(ev) {
    ev.target.src = `/images/Map/equipment-CR-${Online ? 'en' : 'dis'}abled.png`;
  }

  function handleEquipment() {
    dispatch(openMessages(EquipamentoID));
  }

  return (
    <Tooltip
      placement="top"
      title={
        <ul>
          <li>
            <strong>
              {TagPrefixo}-{TagNumero}
            </strong>
          </li>
          <li>
            <strong>Ocorrência: </strong>
            {OcorrenciaDescricao}
          </li>
          <li>
            <strong>Operador: </strong>
            {Operador}
          </li>
          <li>
            <strong>desde </strong>
            {moment(DataInicio)
              .utc()
              .format('DD/MM/YYYY H:m:s')}
          </li>
        </ul>
      }
    >
      <div
        style={{
          textAlign: 'center',
          cursor: 'pointer',
        }}
        onClick={handleEquipment}
      >
        <img {...aditionalProps} onError={addDefaultSrc} />
        <div
          style={{
            backgroundColor: 'white',
            borderRadius: 5,
            marginTop: 5,
            color: 'black',
          }}
        >
          <p style={{ margin: 0 }}>
            {TagPrefixo}-{TagNumero}
          </p>
          {_.ceil(KM, 0)} km/h
        </div>
      </div>
    </Tooltip>
  );
}

const isEqual = (prev, next) =>
  !(prev.Online !== next.Online || prev.Direcao !== next.Direcao || prev.KM !== next.KM);

export default memo(Equipment, isEqual);
