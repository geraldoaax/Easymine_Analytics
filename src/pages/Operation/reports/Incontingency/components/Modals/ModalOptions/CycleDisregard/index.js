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

import React, { useContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { ReportContext } from '@/pages/Operation/reports/Incontingency/Context/ReportContext'

import styles from './index.less'
import { fetchDisregard } from '../Services/api'

const { Text } = Typography
const { TextArea } = Input

const Title = () => {
  return (
    <Row className={styles.title}>
      <Text strong className={styles.titleText}>
        {`${formatMessage({
          id: 'report.ciclo.incontigency.disregard.title',
        })}`}
      </Text>
    </Row>
  )
}

export const CycleDisregard = () => {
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
    appcontext.setMoDisregard(false)
  }

  const onOK = async () => {
    //setLoading(true)
    await validateFields()
      .then(async values => {
        const response = await fetchDisregard({
          ...values,
          Observacao: values.Observacao || '',
          CicloIDs: appcontext.selectedRowKeys,
          ControleHorasBascula: appcontext.selectedControleHoraIDs,
          ControleHorasJustificativaID: 7,
        })

        if (
          response.message ===
          'report.incontingency.disregard.cycle.batch.success'
        ) {
          openNotificationWithIcon(
            'success',
            formatMessage({
              id: 'report.incontingency.disregard.cycle.batch.success',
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
          formatMessage({
            id: 'report.incontingency.disregard.cycle.batch.error',
          })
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
        open={appcontext.moDisregard}
        footer={[
          <Button
            key="back"
            onClick={handleClose}
            disabled={loading}
            className={styles.button}
          >
            {formatMessage({ id: 'component.titleButton.Return' })}
          </Button>,
          <Button
            key="submit"
            type="primary"
            disabled={loading}
            loading={loading}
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
