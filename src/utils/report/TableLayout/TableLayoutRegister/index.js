import React, { PropsWithChildren } from "react";
import { Row, Empty } from "antd";
import { formatMessage } from "umi";
import styles from "./index.less";
import { TableLayoutRegisterTitleProps, TableLayoutRegisterSectionHeaderProps, TableLayoutRegisterSectionTableProps } from './types'



/**
 * 
 * @param {TableLayoutRegisterTitleProps} props 
 * @returns {JSX.Element}
 */
const TableLayoutRegisterTitle = ({
  titleId,
  "data-test-id": dataTestId
}) => {
  return (
    <h2 data-test-id={dataTestId}>{formatMessage({ id: titleId })}</h2>
  )
}


/**
 * 
 * @param {PropsWithChildren<any>} props 
 * @returns {JSX.Element} 
 */
export const RenderChildren = ({ children }) => {
  return (
    <>
      {
        Array.isArray(children) ? (
          children.map((child) => {
            if (Array.isArray(child)) return child.map((c) => c)
            if (!React.isValidElement(child)) return null
            return child
          })
        ) : (
          React.isValidElement(children) ? children : null
        )
      }
    </>
  )
}

/**
 * 
 * @param {PropsWithChildren<TableLayoutRegisterSeasonScreenProps>} props
 * @returns {JSX.Element}
 */
const TableLayoutRegisterSeasonScreen = ({
  children
}) => {
  return (
    <div className={styles.sectionScreen}>
      <RenderChildren>
        {children}
      </RenderChildren>
    </div>
  )
}


/**
 * 
 * @param {PropsWithChildren<TableLayoutRegisterSectionHeaderProps>} props 
 * @returns 
 */
const TableLayoutRegisterSectionHeader = ({
  children
}) => {
  return (
    <Row gutter={[4, 10]} className={styles.row}>
      <RenderChildren>
        {children}
      </RenderChildren>
    </Row>
  )
}



/**
 * @template T
 * @param {PropsWithChildren<TableLayoutRegisterSectionTableProps<T>>} props
 * @returns {JSX.Element} 
 */
function TableLayoutRegisterSectionTable({
  children
}) {
  return (
    <div className={styles.sectionTable}>

      <RenderChildren>
        {children}
      </RenderChildren>
    </div>
  )
}

export const TableLayoutRegister = () => (null)

TableLayoutRegister.Title = TableLayoutRegisterTitle
TableLayoutRegister.SeasonScreen = TableLayoutRegisterSeasonScreen
TableLayoutRegister.SectionHeader = TableLayoutRegisterSectionHeader
TableLayoutRegister.SectionTable = TableLayoutRegisterSectionTable


