import React, { useState, useContext, useEffect } from 'react'
import {
  Table,
  Input,
  InputNumber,
  Popconfirm,
  Form,
  Typography,
  notification,
} from 'antd'

import { formatMessage } from 'umi'

import { MapContext } from '@/components/Map/Context'

import _ from 'lodash'

const EditableCell = ({
  editing,
  dataIndex,
  title,
  inputType,
  record,
  index,
  children,
  ...restProps
}) => {
  const inputNode = inputType === 'number' ? <InputNumber /> : <Input />

  return (
    <td {...restProps}>
      {editing ? (
        <Form.Item
          name={dataIndex}
          style={{ margin: 0 }}
          rules={[
            {
              required: true,
              message: `Please Input ${title}!`,
            },
          ]}
        >
          {inputNode}
        </Form.Item>
      ) : (
        children
      )}
    </td>
  )
}

export default function EditableTable(props) {
  const openNotificationWithIcon = (
    Model,
    returnMenssage,
    returnDescription
  ) => {
    notification[Model]({
      message: returnMenssage,
      description: returnDescription,
    })
  }

  const { climateCondition } = props

  const [form] = Form.useForm()
  const [data, setData] = useState()
  const [editingKey, setEditingKey] = useState('')

  const { tableData, setTableData } = useContext(MapContext)
  //const myContext = useContext(appcontext);

  const isEditing = record => record.key === editingKey

  const edit = record => {
    form.setFieldsValue({
      climate: '',
      distance: '',
      speed: '',
      speedMin: '',
      operation: '',
      ...record,
    })
    setEditingKey(record.key)
  }

  useEffect(() => {
    setData(climateCondition)
  }, [climateCondition])

  const cancel = () => {
    setEditingKey('')
  }

  const save = async key => {
    try {
      const row = await form.validateFields()
      const newData = [...data]
      const index = newData.findIndex(item => key === item.key)

      if (index > -1) {
        const item = newData[index]
        newData.splice(index, 1, {
          ...item,
          ...row,
        })
        if (+row.speedMin > +row.speed) {
          openNotificationWithIcon(
            'warning',
            formatMessage({
              id: 'securityArea.title.minimum.speed.greater.than.maximum',
            })
          )
        } else {
          setTableData(newData)
          setData(newData)
          setEditingKey('')
        }
      } else {
        newData.push(row)
        setData(newData)
        setTableData(newData)
        setEditingKey('')
      }
    } catch (errInfo) {
      console.log('Validate Failed:', errInfo)
    }
  }

  const columns = [
    {
      title: formatMessage({ id: 'securityArea.title.climate' }),
      dataIndex: 'climate',
      width: '40%',
      editable: false,
    },
    {
      title: formatMessage({ id: 'securityArea.title.speedMax' }),
      dataIndex: 'speed',
      width: '15%',
      editable: true,
    },
    {
      title: formatMessage({ id: 'securityArea.title.speedMin' }),
      dataIndex: 'speedMin',
      width: '15%',
      editable: true,
    },
    {
      title: formatMessage({ id: 'securityArea.title.safetyDistanceMeters' }),
      dataIndex: 'distance',
      width: '15%',
      editable: true,
    },
    {
      title: 'Operação',
      dataIndex: 'operation',
      render: (_, record) => {
        const editable = isEditing(record)
        return editable ? (
          <span>
            <a onClick={() => save(record.key)} style={{ marginRight: 8 }}>
              {formatMessage({ id: 'component.titleButton.Save' })}
            </a>
            <Popconfirm
              title={formatMessage({ id: 'securityArea.title.cancel?' })}
              onConfirm={cancel}
            >
              <a>{formatMessage({ id: 'button.Cancel' })}</a>
            </Popconfirm>
          </span>
        ) : (
          <Typography.Link
            disabled={editingKey !== ''}
            onClick={() => edit(record)}
          >
            {formatMessage({ id: 'component.tagSelect.Edit' })}
          </Typography.Link>
        )
      },
    },
  ]

  const mergedColumns = columns.map(col => {
    if (!col.editable) {
      return col
    }
    return {
      ...col,
      onCell: record => ({
        record,
        inputType: col.dataIndex === 'number',
        dataIndex: col.dataIndex,
        title: col.title,
        editing: isEditing(record),
      }),
    }
  })

  return (
    <Form form={form} component={false}>
      <Table
        components={{
          body: {
            cell: EditableCell,
          },
        }}
        bordered
        dataSource={data}
        columns={mergedColumns}
        rowClassName="editable-row"
        pagination={{
          onChange: cancel,
        }}
      />
    </Form>
  )
}
