import React, { useEffect, useContext, useState } from 'react'
import { formatMessage } from 'umi'
import { Form, Button, InputNumber, Input, DatePicker } from 'antd'

// import moment from 'moment';
import { getClimate } from '@/components/Forms/services/api'
import EditTable from '@/components/Forms/EditTable'
import { MapContext } from '@/components/Map/Context'
import SelectYesOrNo from '@/components/SelectYesOrNo'

import styles from './index.less'
//import { FormUpdateContext } from '@/components/Forms/Context/index';

const tailLayout = {
  wrapperCol: { offset: 8, span: 16 },
}

const label = {
  padding: '0 0 8px',
  lineHeight: 1.5715,
  whiteSpace: 'initial',
  textAlign: 'left',
  fontSize: '14px',
  color: 'rgba(255, 255, 255, 0.85)',
}

const marginLeft1 = {
  marginLeft: '1rem',
}

export default function SecurityAreaForm(props) {
  const { handleSave, record, securityAreaCode, close, update } = props

  const [climateCondition, setClimateCondition] = useState([])
  const [form] = Form.useForm()

  const {
    tableData,
    setTableData,
    resetClimates,
    setResetClimates,
  } = useContext(MapContext)

  useEffect(() => {
    getClimate().then(values => {
      const conditions = []

      try {
        values.forEach(value =>
          conditions.push({
            key: value.ClimaID,
            climate: value.Descricao,
            speed: value.Velocidade,
            speedMin: value.VelocidadeMin || 0,
            distance: value.Distancia,
          })
        )
      } catch (error) {}

      setClimateCondition(conditions)
      //console.log('climateCondition', climateCondition);
    })
  }, [resetClimates])

  // #region effects
  useEffect(() => {
    form.resetFields()
    console.log('entrou update')

    try {
      if (Object.keys(record).length > 0) {
        form.setFieldsValue({
          code: record.AreaID,
        })
      } else {
        form.setFieldsValue({
          code: securityAreaCode,
        })
      }
      console.log('record', record.AreaID)
    } catch (error) {}
  }, [record, securityAreaCode])

  const onReset = () => {
    form.setFieldsValue({
      description: '',
      dateStart: null,
      active: true,
    })
    setResetClimates(Math.random() * 2.5)
  }

  const onFinish = () => {
    handleSave(form)
  }

  return (
    <Form layout="vertical" form={form} name="SourceForm" onFinish={onFinish}>
      <Form.Item
        name="code"
        label={formatMessage({ id: 'security.area.label.code' })}
        rules={[
          {
            required: false,
            message: formatMessage({ id: 'security.area.code.validation' }),
          },
        ]}
      >
        <InputNumber disabled name="code" />
      </Form.Item>
      <Form.Item
        name="description"
        label={formatMessage({ id: 'security.area.label.description' })}
        rules={[
          {
            required: true,
            message: formatMessage({
              id: 'security.area.description.validation',
            }),
          },
        ]}
      >
        <Input name="Descricao" />
      </Form.Item>

      <div>
        {
          //<span style={label}> Vigência </span>
        }
        <div>
          <Form.Item
            name="dateStart"
            label={formatMessage({ id: 'security.area.label.startDate' })}
            /* label={`${formatMessage({ id: 'validityOfshifts.label.dateStart' })} >>> ${moment
              .utc(_.get(appcontext.record, 'DataInicio', 'pt'))
              .format('DD/MM/YYYY H:m:s')}`} */
            rules={[
              {
                required: true,
                message: formatMessage({
                  id: 'validityOfshifts.dateStart.validation',
                }),
              },
            ]}
          >
            <DatePicker
              sytles={{ width: '100%' }}
              showTime
              placeholder={formatMessage({
                id: 'validityOfshifts.placeholder.dateStart',
              })}
            />
          </Form.Item>

          <Form.Item
            name="dateEnd"
            label={formatMessage({ id: 'security.area.label.endDate' })}
            /* label={`${formatMessage({ id: 'validityOfshifts.label.dateEnd' })} >>> ${moment
              .utc(_.get(appcontext.record, 'DataFim', 'pt'))
              .format('DD/MM/YYYY H:m:s')}`} */
            rules={[
              {
                required: false,
                message: formatMessage({
                  id: 'validityOfshifts.dateEnd.validation',
                }),
              },
            ]}
          >
            <DatePicker
              sytles={{ width: '100%' }}
              disabled={true}
              showTime
              placeholder={formatMessage({
                id: 'validityOfshifts.placeholder.dateEnd',
              })}
            />
          </Form.Item>

          <Form.Item
            name="active"
            label={formatMessage({ id: 'source.label.active' })}
            rules={[
              {
                required: true,
                message: formatMessage({ id: 'source.active.validation' }),
              },
            ]}
          >
            <SelectYesOrNo />
          </Form.Item>
        </div>
      </div>

      <EditTable climateCondition={climateCondition} />

      <Button className={styles.button} type="primary" htmlType="submit">
        OK
      </Button>
      <Button
        className={styles.button}
        htmlType="button"
        onClick={() => {
          close(false)
          onReset()
        }}
      >
        Cancelar
      </Button>
    </Form>
  )
}
