import {
  Modal,
  Button,
  notification,
  Typography,
  Row,
  Col,
  Input,
  Form,
} from 'antd'

import { DeleteOutlined } from '@ant-design/icons'

import React, { useContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'

import { ReportContext } from '@/pages/Operation/reports/Incontingency/Context/ReportContext'

import SelectJustifyCycle from '@/components/SelectJustifyCycle'

import styles from './index.less'
import { fetch } from './../Services/api'
const { Text } = Typography
const { TextArea } = Input

const Title = () => {
  return (
    <Row className={styles.title}>
      <Text strong className={styles.titleText}>
        {`${formatMessage({
          id: 'report.ciclo.incontigency.editdmt.title',
        })}`}
      </Text>
    </Row>
  )
}

export const CycleChangeDMT = () => {
  const [data, setData] = useState({})
  const [loading, setLoading] = useState(false)
  const appcontext = useContext(ReportContext)
  const [form] = Form.useForm()
  const {
    validateFields,
    resetFields,
    getFieldDecorator,
    getFieldsError,
    getFieldValue,
  } = form

  const openNotificationWithIcon = (
    type,
    returnMenssage,
    returnDescription
  ) => {
    notification[type]({
      message: returnMenssage,
      description: returnDescription,
    })
  }

  const handleClose = () => {
    appcontext.setMoChangeDMT(false)
  }

  const onOK = async () => {
    await validateFields()
      .then(async values => {
        const response = await fetch({
          ...values,
          Observacao: values.Observacao || '',
          CicloIDs: appcontext.selectedRowKeys,
          ControleHorasBascula: appcontext.selectedControleHoraIDs,
        })

        if (
          response.message === 'report.incontingency.edit.cycle.batch.success'
        ) {
          openNotificationWithIcon(
            'success',
            formatMessage({
              id: 'report.incontingency.edit.cycle.batch.success',
            })
          )
          resetFields()
          handleClose()
        }
      })
      .catch(errorInfo => {
        getFieldsError()
        openNotificationWithIcon(
          'error',
          formatMessage({ id: 'report.incontingency.edit.cycle.batch.error' })
        )
      })
      .finally(() => {
        appcontext.Search()
      })

    setLoading(false)
  }

  // useEffect(() => {}, [appcontext.menuOptionsSelectedData])

  return (
    data && (
      <Modal
        title={<Title />}
        onCancel={handleClose}
        width={420}
        open={appcontext.moChangeDMT}
        footer={[
          <Button key="back" onClick={handleClose} disabled={loading}>
            {formatMessage({ id: 'component.titleButton.Return' })}
          </Button>,
          <Button
            key="submit"
            type="primary"
            loading={loading}
            disabled={loading}
            onClick={() => {
              if (!loading) {
                setLoading(true)
                onOK()
              }
            }}
          >
            {formatMessage({ id: 'button.ok' })}
          </Button>,
        ]}
      >
        <Form
          layout="vertical"
          form={form}
          name="IcontigencyActivityEditorForm"
        >
          <Row>
            <Col span={24}>
              <Form.Item
                name="EmptyDMT"
                label={formatMessage({ id: 'activity.label.emptyDMT' })}
                rules={[{ required: true }]}
              >
                <Input type="number" />
              </Form.Item>
            </Col>
          </Row>
          <Row>
            <Col span={24}>
              <Form.Item
                name="FullDMT"
                label={formatMessage({ id: 'activity.label.fullDMT' })}
                rules={[{ required: true }]}
              >
                <Input type="number" />
              </Form.Item>
            </Col>
          </Row>

          <Row>
            <Col span={24}>
              <Form.Item
                name="JustificativaID"
                label={formatMessage({
                  id: 'cycle.justifications.label.validation',
                })}
                rules={[{ required: true }]}
              >
                <SelectJustifyCycle />
              </Form.Item>
            </Col>
          </Row>
          <Row>
            <Col span={24}>
              <Form.Item
                name="Observacao"
                label={formatMessage({ id: 'app.settings.Note' })}
                rules={[{ required: false }]}
              >
                <TextArea
                  maxLength={255}
                  minLength={1}
                  placeholder={formatMessage({
                    id: 'app.settings.placeholder.Note',
                  })}
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    )
  )
}
