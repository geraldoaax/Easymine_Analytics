import React, { memo } from 'react';
import '@ant-design/compatible/assets/index.css';
import { formatMessage } from 'umi';
import { Drawer } from 'antd';
import DrawerMessagesByEquipment from '@/components/Equipments/EquipmentList/components/DrawerMessagesByEquipment';

function DrawerMessagesContainer({ visible, changeVisibility }) {
  function handleDrawer() {
    changeVisibility();
  }

  return (
    <Drawer
      title={formatMessage({ id: 'message.drawer.equipments.title' })}
      width={350}
      onClose={handleDrawer}
      visible={visible}
    >
      <DrawerMessagesByEquipment idEquip={1} />
    </Drawer>
  );
}

export default memo(DrawerMessagesContainer);
