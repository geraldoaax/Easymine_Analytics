// #region import do react, antd, dva e umi
import React, { memo, useState, useContext, useEffect } from 'react';
import { useSelector, useDispatch } from 'dva';
import { List, Typography, Badge } from 'antd';
// #endregion

// #region import do Context-Provider
import { EquipmentListContext } from '@/components/Equipments/EquipmentList/contexts/EquipmentListContext';
// #endregion

// #region icons
import { RightOutlined, CommentOutlined } from '@ant-design/icons';
// #endregion

// #region  styles
// #endregion

// #region import dos components
import EquipmentImage3D from '@/components/Equipments/EquipmentImage3D';

const { Text } = Typography;
// #endregion

// #region import dos componentes locais
// #endregion

// #region component
function ListItem({ data }) {
  // #region  Form
  // #endregion

  // #region ContextApi
  const appcontext = useContext(EquipmentListContext);
  // #endregion

  // #region Dispatch
  const dispatch = useDispatch();
  // #endregion

  // #region  const
  const drawerEquipmentListChilderVisible = useSelector(
    state => state.equipment.drawerEquipmentListChilderVisible,
  );

  const Configs = () => (
    <span onClick={openDrawerChilder} style={{ fontSize: '20px' }}>
      <RightOutlined />
    </span>
  );
  // #endregion

  // #region  functions
  async function openDrawerChilder() {
    if (drawerEquipmentListChilderVisible === false) {
      dispatch({
        type: 'equipment/openDrawerEquipmentListChilder',
        payload: data.EquipamentoID,
      });
    }
  }
  // #endregion

  return (
    <List.Item actions={[<Configs />]}>
      <List.Item.Meta
        title={
          <Text>
            {data.TagPrefixo}-{data.TagNumero}
            {'   '}
            <Badge count={data.Count} />
          </Text>
        }
        avatar={
          <EquipmentImage3D
            equipmentID={data.EquipamentoID}
            TagPrefixo={data.TagPrefixo}
            width={70}
            height={40}
          />
        }
      />
    </List.Item>
  );
}
// #endregion

// #region export component
export default memo(ListItem);
// #endregion
