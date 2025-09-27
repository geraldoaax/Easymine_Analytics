/* eslint-disable no-shadow */
// #region import do react, antd, dva e umi
import React, { useState, createContext } from 'react'
// #endregion

// #region createContext
export const ActivityEditorContext = createContext()
// #endregion

// #region  Provider
export const ActivityEditorProvider = ({ children }) => {
  const [record, setRecord] = useState([])

  const [visibleModalActivityEditor, setVisibleModalActivityEditor] = useState(
    false
  )

  const [
    visibleModalActivityEditorGrouping,
    setVisibleModalActivityEditorGrouping,
  ] = useState(false)

  const updateVisibleModalActivityEditor = async record => {
    setRecord(record)
    setVisibleModalActivityEditor(!visibleModalActivityEditor)
  }

  const updateVisibleModalActivityEditorGrouping = async record => {
    setRecord(record)
    setVisibleModalActivityEditorGrouping(!visibleModalActivityEditorGrouping)
  }

  // #endregion

  return (
    <ActivityEditorContext.Provider
      value={{
        visibleModalActivityEditor,
        updateVisibleModalActivityEditor,
        visibleModalActivityEditorGrouping,
        updateVisibleModalActivityEditorGrouping,
        record,
      }}
    >
      {children}
    </ActivityEditorContext.Provider>
  )
}
// #endregion
