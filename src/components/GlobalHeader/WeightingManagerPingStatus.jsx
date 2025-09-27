import React, { useState, useEffect } from 'react';
import BalanceScaleSvg from './BalanceScaleSvg';
import request from '@/utils/request';
import { Tooltip } from 'antd';
import styles from './index.less'; // Assuming similar styling to SocketView
import { useParameterAsBoolean } from '@/Hooks/useParameter';
import moment from 'moment';
import { formatMessage } from '@/utils/locale';

const WeightingManagerPingStatus = () => {
  const [statusColor, setStatusColor] = useState('red'); // Default to red
  const enabledWeightingMonitor = useParameterAsBoolean(100, false);
  const [isOnline, setIsOnline] = useState(false);
  const [alertMsg, setAlertMsg] = useState('');

  const fetchPingStatus = async () => {
    try {
      const response = await request('/tools/external-functionality/v1/index', {
        method: 'GET',
      });

      if (Array.isArray(response)) {
        const item = response.find(item => item.FuncionalidadeExternaID === 1);

        if (item) {
          const date = item.Data ? moment(item.Data.replace('Z', '')).toDate() : null;
          const feature = formatMessage({ id: 'tools.external.functionality.weight.scale' });
          const msg = `${feature}: ${item.Online ? formatMessage({ id: 'tools.external.functionality.alert.not.respond.msg' }) : formatMessage({ id: 'tools.external.functionality.alert.offline.msg' })}`;
          const alert = item.Online === false || (item.Online === true && moment().diff(date, 'minutes') > 10)
          setAlertMsg(alert ? msg : '');
          setIsOnline(item.Online);
          return;
        }
        setLastPing(null);
      }
    } catch (error) {
      console.error('Error fetching ping status:', error);
      setLastPing(null); // Reset on error
    }
  };

  useEffect(() => {
    if (!enabledWeightingMonitor) return; // Exit if the monitor is not enabled
    fetchPingStatus(); // Initial fetch

    const interval = setInterval(() => {
      fetchPingStatus();
    }, 60 * 1000); // Fetch every minute

    return () => clearInterval(interval); // Cleanup on unmount
  }, [enabledWeightingMonitor]);

  useEffect(() => {

    if (!isOnline) {
      setStatusColor('red');
      return;
    }

    setStatusColor(alertMsg ? '#F74231' : '#00A754'); // Set to red if alert message exists, otherwise green
  }, [alertMsg, isOnline]);

  if (!enabledWeightingMonitor) return null; // Exit if the monitor is not enabled

  return (
    <Tooltip title={alertMsg}>
      <span className={styles.iconWeight} >
        <BalanceScaleSvg color={statusColor} />
      </span>
    </Tooltip>
  );
};

export default WeightingManagerPingStatus;
