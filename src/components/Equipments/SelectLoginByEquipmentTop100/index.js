import React, { memo, useEffect, useState } from 'react';
import { Select, Tooltip, Button, Row, Col, Drawer } from 'antd';
import { formatMessage } from 'umi';
import _ from 'lodash';

import moment from 'moment';
import { standardizationWords } from '@/utils/string';

// #region Icons
import { LoginOutlined } from '@ant-design/icons';
// #endregion

// #region import dos components
import FormAddLogin from '@/components/Equipments/FormAddLogin';
import styles from './index.less';
import { fetch } from './services/api';
// #endregion

const { Option } = Select;

function SelectLoginByEquipmentTop100({ onChange, value, disabled, EquipamentoID = null }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  async function loadData() {
    setData([]);

    setLoading(true);
    if (EquipamentoID !== null) {
      const result = await fetch({ equipmentID: EquipamentoID });

      if (result.length > 0) {
        setData(result);
      }
    }

    setLoading(false);
  }

  const [visible, setVisible] = useState(false);
  // #endregion

  // #region functions
  function handleVisible() {
    setVisible(!visible);
    loadData();
  }

  useEffect(() => {
    if (_.isNumber(EquipamentoID)) {
      loadData();
    }
  }, [EquipamentoID]);

  return (
    <>
      <Row>
        <Col span={21}>
          <Select
            className={styles.inputStyle}
            showSearch
            placeholder={formatMessage({
              id: 'equipment.placeholder.selectLogin',
            })}
            size="default"
            optionFilterProp="children"
            onChange={onChange}
            filterOption={(input, option) =>
              option.props.children
                .toString()
                .toLowerCase()
                .indexOf(input.toString().toLowerCase()) >= 0
            }
            loading={loading}
            value={value}
            disabled={disabled}
          >
            {data.map(item => (
              <Option key={item.LoginID} value={item.LoginID}>
                <p>{`${item.Nome ? standardizationWords(item.Nome).substring(60, 0) : ''}...`}</p>
                <p>
                  logado em: {moment.utc(item.DataLogin).format('L')}{' '}
                  {moment.utc(item.DataLogin).format('LTS')}
                </p>{' '}
                horimetro: {item.HorimetroLogin}
              </Option>
            ))}
          </Select>
        </Col>
        <Col span={3}>
          <Tooltip title="Adicionar login">
            <Button
              type="secundary"
              shape="circle"
              icon={<LoginOutlined />}
              onClick={handleVisible}
            />
          </Tooltip>
        </Col>
      </Row>
      <Drawer
        title={formatMessage({ id: 'title.addLogin' })}
        visible={visible}
        onClose={handleVisible}
        placement="right"
        key="right"
        destroyOnClose
      >
        <FormAddLogin equipmentID={EquipamentoID} />
      </Drawer>
    </>
  );
}

export default memo(SelectLoginByEquipmentTop100);
