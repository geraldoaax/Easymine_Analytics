// #region import do react, antd, dva e umi
import React, { useState, createContext } from 'react';
// #endregion

// #region import de api´s
import {
  getEquipmentOccurrence,
  createNewTimelineOcurrence,
  updateTimelineOccurrence,
  getOcorrenceById,
} from '../services/api';
// #endregion

// #region createContext
export const OccurrenceContext = createContext();
// #endregion

// #region  Provider
const OccurrenceProvider = ({ children }) => {
  // #region const
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [visibleModalAddOccurrence, setVisibleModalAddOccurrence] = useState(false);
  const [visibleModalUpdateOccurrence, setVisibleModalUpdateOccurrence] = useState(false);
  const [record, setRecord] = useState(null);
  const [filter, setFilter] = useState('');
  const [lastOcorrence, setLastOcorrence] = useState(null);
  // #endregion

  // #region funcoes
  // #region  Buscamos as origens
  const GetData = async () => {
    const result = await getEquipmentOccurrence(record);
    setData(result);
  };
  // #endregion

  // #region  Buscamos as origens
  const GetOcorrenceById = async ocorrenceID => {
    const ocorrence = await getOcorrenceById(ocorrenceID);
    return ocorrence;
  };
  // #endregion

  // #region criamos uma nova ocorrencia e atualizamos os dados
  const createNewOccurrence = async data => {
    await createNewTimelineOcurrence(data);
  };
  // #endregion

  // #region  fazemos a alteração na ocorrencia
  const updateOldOccurrence = async data => {
    await updateTimelineOccurrence(data);
  };
  // #endregion

  // #region alteramos o status de visivel do modal para adicionar ocorrencias
  const updateVisibleModalAddOccurrence = async equipmentID => {
    setRecord(equipmentID);
    setVisibleModalAddOccurrence(false);
  };
  // #endregion

  // #region alteramos o status de visivel do modal para atualizar ocorrencias
  const updateVisibleModalUpdateOccurrence = async equipmentID => {
    setRecord(equipmentID);
    setVisibleModalUpdateOccurrence(!visibleModalUpdateOccurrence);
  };
  // #endregion

  const updateFilter = async filter => {
    setFilter(filter);
  };
  // #endregion

  return (
    <OccurrenceContext.Provider
      value={{
        loading,
        data,
        GetData,
        updateVisibleModalAddOccurrence,
        visibleModalUpdateOccurrence,
        updateVisibleModalUpdateOccurrence,
        record,
        visibleModalAddOccurrence,
        setVisibleModalAddOccurrence,
        createNewOccurrence,
        updateOldOccurrence,
        filter,
        updateFilter,
        GetOcorrenceById,
        lastOcorrence,
        setLastOcorrence,
      }}
    >
      {children}
    </OccurrenceContext.Provider>
  );
};
// #endregion

// #region export do Provider
export default OccurrenceProvider;
// #endregion
