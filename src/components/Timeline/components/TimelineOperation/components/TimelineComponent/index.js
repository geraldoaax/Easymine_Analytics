/* eslint-disable no-nested-ternary */
// #region import do react, antd, dva e umi
import React, { memo, useContext, useEffect } from 'react';
import { ClockCircleOutlined } from '@ant-design/icons';
import { Timeline, notification } from 'antd';
import { formatMessage } from 'umi';
import moment from 'moment';
import { standardizationWords } from '@/utils/string';
// #endregion

// #region import do ContextApi
import { OperationContext } from '@/components/Timeline/components/TimelineOperation/contexts/OperationContext';
// #endregion

// #region import dos styles
import styles from './index.less';
// #endregion

// #region component
function TimelineComponent(props) {
  // #region ContextApi
  const appcontext = useContext(OperationContext);
  // #endregion

  // #region consts
  const { DataInicio, FrenteDescricao, UsuarioAtualizacaoNome } = props.data;
  const { index } = props;

  const openNotificationWithIcon = (type, returnMenssage, returnDescription) => {
    notification[type]({
      message: returnMenssage,
      description: returnDescription,
    });
  };

  const title = (
    <>{index === 0 ? <ClockCircleOutlined style={{ fontSize: '16px', color: 'gray' }} /> : null}</>
  );

  const infos = (
    <>
      <p>{FrenteDescricao || `${formatMessage({ id: 'operation.noActivity' })}`}</p>
      <p>
        {moment.utc(DataInicio).format('L')} {moment.utc(DataInicio).format('LTS')}
      </p>
      <p>{`${
        UsuarioAtualizacaoNome ? standardizationWords(UsuarioAtualizacaoNome).substring(25, 0) : ''
      }...`}</p>
    </>
  );
  // #endregion

  // #region functions
  async function actionTimelineITem(params) {
    if (index === 0) {
      openNotificationWithIcon('warning', formatMessage({ id: 'operation.update.warning' }));
    } else if (appcontext.visibleModalUpdateOperation === false) {
      await appcontext.updateVisibleModalUpdateOperation(params);
    }
  }
  // #endregion

  useEffect(() => {
    if (index === 0) {
      appcontext.SetLastOperation(props);
    }
  }, []);

  return (
    <Timeline.Item
      className={styles.timelineItem}
      onClick={() => actionTimelineITem(props.data)}
      dot={index === 0 ? title : null}
    >
      {infos}
    </Timeline.Item>
  );
}
// #endregion

// #region export component
export default memo(TimelineComponent);
// #endregion
