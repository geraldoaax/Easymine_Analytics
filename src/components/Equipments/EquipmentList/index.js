// #region import do react, antd, dva e umi
import React, { memo, useContext, useState, useEffect } from 'react';
// #endregion

// #region import do Context-Provider
import EquipmentListProvider from '@/components/Equipments/EquipmentList/contexts/EquipmentListContext';
// #endregion

// #region import dos components
// #endregion

// #region import dos componentes locais
import ListEquipments from '@/components/Equipments/EquipmentList/components/ListEquipments';
// #endregion

// #region  component
function EquipmentList({ drawerType }) {
  return (
    <EquipmentListProvider>
      <ListEquipments drawerType={drawerType} />
    </EquipmentListProvider>
  );
}
// #endregion

// #region export component
export default memo(EquipmentList);
// #endregion
