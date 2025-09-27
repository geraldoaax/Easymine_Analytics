import React, { useContext, useEffect, useRef, useState } from 'react';
import { formatMessage } from 'umi'
import { Form, Input, Table, Button, Typography } from 'antd';
import { TEditableRow, TEditableCell, TEditableTable, TEditableContextType, TInputRef } from './types'
import { PlusCircleFilled } from '@ant-design/icons';
import { ModalAdd } from './components/ModalAdd';

const { Text } = Typography

/**
 * @type {TEditableContextType}
 */
const EditableContext = React.createContext(null);


/**
 * @type {TEditableRow}
 */
const EditableRow = ({ index, ...props }) => {
  const [form] = Form.useForm();
  return (
    <Form form={form} component={false}>
      <EditableContext.Provider value={form}>
        <tr {...props} />
      </EditableContext.Provider>
    </Form>
  );
};


/**
 * @type {TEditableCell}
 */
const EditableCell = ({
  title,
  editable,
  children,
  dataIndex,
  record,
  render,
  handleSave,
  ...restProps
}) => {
  const [editing, setEditing] = useState(false);

  /**
   * @type {React.MutableRefObject<TInputRef>}
   */
  const inputRef = useRef(null);
  const form = useContext(EditableContext);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
    }
  }, [editing]);


  const toggleEdit = () => {
    setEditing(!editing);
    form.setFieldsValue({
      [dataIndex]: record[dataIndex],
    });
  };

  const save = async () => {
    try {
      const values = await form.validateFields();
      toggleEdit();

      handleSave({
        ...record,
        ...values,
      });
    } catch (errInfo) {
      console.log('Save failed:', errInfo);
    }
  };


  let childNode = children;
  if (editable) {
    childNode = editing ? (
      <Form.Item
        style={{
          margin: 0,
        }}
        name={dataIndex}
        rules={[
          {
            required: true,
            message: `${title} is required.`,
          },
        ]}
      >
        <Input ref={inputRef} onPressEnter={save} onBlur={save} />
      </Form.Item>
    ) : (
      <div
        className="editable-cell-value-wrap"
        style={{
          paddingRight: 24,
        }}
        onClick={toggleEdit}
      >
        {children}
      </div>
    );
  }
  return <td {...restProps}>{childNode}</td>;
};


/**
 * @type {TEditableTable}
 */

export const EditableTable = ({ dataSource, onChangeDataSource, columns, onHasChanges, ...props }) => {

  const [internalDataSource, setInternalDataSource] = useState(dataSource);
  const [hasChanges, setHasChanges] = useState(false)
  const [visibleModalAdd, setVisibleModalAdd] = useState(false)
  const colRef = useRef(null)


  const handleChange = (value) => {
    onChangeDataSource && onChangeDataSource(value)
    handleHasChanges(false)
  }

  const handleCancel = () => {
    setInternalDataSource([...dataSource])
    handleHasChanges(false)
  }

  const handleHasChanges = (hasChanges) => {
    onHasChanges && onHasChanges(hasChanges)
    setHasChanges(hasChanges)
  }

  const handleSave = (row) => {
    const newData = [...internalDataSource];
    const index = newData.findIndex((item) => row.col === item.col);
    let result = newData.filter((item) => row.col !== item.col);
    const part1 = result.slice(0, index);
    const part2 = result.slice(index);
    result = [...part1, row, ...part2];
    setInternalDataSource(result);
    handleHasChanges(true)
  };

  const handleAdd = (col) => {
    colRef.current = col
    handleShowModalAdd()
  }


  const handleShowModalAdd = () => {
    setVisibleModalAdd(true)
  }

  const handleHideModalAdd = () => {
    setVisibleModalAdd(false)
    colRef.current = null
  }

  const handleModalAddSubmit = ({ value }) => {
    const col = colRef.current

    if (!col || !internalDataSource) return

    const { dataIndex } = col

    const newData = [...internalDataSource].map((item) => ({ ...item, [dataIndex]: value }))

    setInternalDataSource(newData)
    setHasChanges(true)

    handleHideModalAdd()
  }

  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  };

  const _columns = (columns || []).map((col) => {

    if (col.dataIndex === 'col') {
      return {
        ...col,
        title: <>
          {
            hasChanges ? <div
              style={{ display: 'flex', justifyContent: 'space-around' }}
            >
              <Button type='primary' onClick={() => handleChange(internalDataSource)}>{
                formatMessage({ id: 'expressions.save' })
              }
              </Button>
              <Button type='primary' danger onClick={() => handleCancel()}>{
                formatMessage({ id: 'expressions.cancel' })
              }
              </Button>
            </div > : null}
        </>
      }
    }

    if (!col.editable) {
      return col;
    }
    return {
      ...col,
      onCell: (record) => ({
        record,
        editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave
      }),
      title: <div
        style={{ display: 'flex' }}
      >
        <span
          style={{ flex: 1, display: 'flex', alignItems: 'center', textAlign: 'center' }}
        >
          {col.title}
        </span>
        <PlusCircleFilled style={{ marginLeft: 10, cursor: 'pointer', color: '#44d1dd' }} onClick={() => handleAdd(col)} />
      </div>
    };
  });


  useEffect(() => {
    setInternalDataSource(dataSource)
  }, [dataSource])


  return (
    <>
      {hasChanges ? <div style={{ height: 26, backgroundColor: 'firebrick', marginBottom: 5 }} >
        <Text strong >{formatMessage({ id: 'weighting.manager.warning.table.pending.changes' })}</Text>
      </div> : null}
      <Table
        components={components}
        rowClassName={() => 'editable-row'}
        bordered
        dataSource={internalDataSource}
        columns={_columns}
        {...props}
      />
      <ModalAdd visible={visibleModalAdd} onCancel={handleHideModalAdd} onSubmit={handleModalAddSubmit} />
    </>)
}