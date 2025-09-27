//#region import do react, antd, dva e umi
import React, { useState, createContext } from 'react';
import { useSelector } from 'dva';
import _ from 'lodash';
//#endregion

//#region import de api´s
import { listEquipmentMessagesUnread } from '@/components/Equipments/EquipmentList/services/api';
//#endregion

//#region create context
export const EquipmentListContext = createContext();
//#endregion

//#region provider
const EquipmentListProvider = ({ children }) => {
  //#region const
  const [equipmentId, setEquipmentId] = useState(0);
  const [data, setData] = useState([]);
  //#endregion

  //#region functions
  async function GetData() {
    const result = await listEquipmentMessagesUnread();
    setData(result);
  }

  //#endregion

  return (
    <EquipmentListContext.Provider
      value={{
        equipmentId,
        setEquipmentId,
        data,
        GetData,
      }}
    >
      {children}
    </EquipmentListContext.Provider>
  );
};
//#endregion

//#region export do Provider
export default EquipmentListProvider;
//#endregion
