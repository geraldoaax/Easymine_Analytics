// #region import do react, antd, dva e umi
import React, { useState, createContext } from 'react';
// #endregion

// #region import de api´s
import {
  getEquipmentOperation,
  createNewTimelineOperation,
  updateTimelineOperation,
} from '../services/api';
// #endregion

// #region createContext
export const OperationContext = createContext();
// #endregion

// #region  Provider
const OperationProvider = ({ children }) => {
  // #region const
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [visibleModalAddOperation, setVisibleModalAddOperation] = useState(false);
  const [visibleModalUpdateOperation, setVisibleModalUpdateOperation] = useState(false);
  const [record, setRecord] = useState([]);
  const [filter, setFilter] = useState('');
  const [lastOperation, SetLastOperation] = useState(null);

  // #endregion

  // #region funcoes
  // Buscamos as origens
  const GetData = async () => {
    const result = await getEquipmentOperation();
    setData(result);
  };

  const createNewOperation = async data => {
    await createNewTimelineOperation(data);
  };

  const updateOldOperation = async data => {
    await updateTimelineOperation(data);
  };

  const updateVisibleModalAddOperation = async record => {
    setRecord(record);
    setVisibleModalAddOperation(!visibleModalAddOperation);
  };

  const updateVisibleModalUpdateOperation = async record => {
    setRecord(record);
    setVisibleModalUpdateOperation(!visibleModalUpdateOperation);
  };

  const updateFilter = async filter => {
    setFilter(filter);
  };
  // #endregion

  return (
    <OperationContext.Provider
      value={{
        loading,
        data,
        GetData,
        visibleModalAddOperation,
        updateVisibleModalAddOperation,
        visibleModalUpdateOperation,
        updateVisibleModalUpdateOperation,
        record,
        createNewOperation,
        updateOldOperation,
        filter,
        updateFilter,
        lastOperation,
        SetLastOperation,
      }}
    >
      {children}
    </OperationContext.Provider>
  );
};
// #endregion

// #region export do Provider
export default OperationProvider;
// #endregion
