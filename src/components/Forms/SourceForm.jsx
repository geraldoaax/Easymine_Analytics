/* eslint-disable eqeqeq */
import React, { useState, useEffect } from 'react'
import { formatMessage } from 'umi'
import { Input, Form, InputNumber, Button, Select, Space } from 'antd'
import StringMask from 'string-mask'

import SelectYesOrNo from '@/components/SelectYesOrNo'
import SelectLocalGroup from '@/components/Operations/SelectLocalGroup'
import SelectMaterialType from '@/components/Operations/SelectMaterialType'
import _ from 'lodash'
import styles from './index.less'
import { SelectMaterialEspecification } from '../Operations/SelectMaterialEspecification'

const { Option } = Select

const tailLayout = {
  wrapperCol: { offset: 8, span: 16 },
}

export default function SourceForm(props) {
  const { handleSave, record, sourceCode, onTypeChange, onCancel } = props

  //console.log(' source form sourceCode', sourceCode);
  const [form] = Form.useForm()
  const { setFieldsValue } = form

  const [olderDensity, setOlderDensity] = useState(null)
  const [olderVolume, setOlderVolume] = useState(null)
  const [olderTonnes, setOlderTonnes] = useState(null)

  const [disableDensity, setDisableDensity] = useState(false)
  const [disableVolume, setDisableVolume] = useState(false)
  const [disableTonnes, setDisableTonnes] = useState(false)

  const [especificationMaterial, setEspecificationMaterial] = useState(null)

  const mask = new StringMask('#,90', { reverse: true })

  const applyMask = strNumber => {
    if (strNumber && strNumber !== '') {
      return mask.apply(
        strNumber
          .toString()
          .replace(/^\D+/g, '')
          .replace('.', '')
          .replace(',', '')
      )
    }
    return '0,00'
  }

  function handleNumberMask(value, type) {
    if (value !== undefined) {
      const newValue = applyMask(form.getFieldValue(type))

      if (type === 'tonnes') {
        form.setFieldsValue({
          tonnes: newValue,
        })
      } else if (type === 'volume') {
        form.setFieldsValue({
          volume: newValue,
        })
      } else if (type === 'density') {
        form.setFieldsValue({
          density: newValue,
        })
      }
    }
  }

  const handleFieldValues = () => {
    // #region tratamento das toneladas

    const tonnes = form.getFieldValue('tonnes')
    const volume = form.getFieldValue('volume')
    const density = form.getFieldValue('density')

    let formattedTonnes = tonnes
      ? parseFloat(tonnes.toString().replace(/,/g, ''))
      : tonnes
    // #endregio

    // #region tratamento do volume
    let formattedVolume = volume
      ? parseFloat(volume.toString().replace(/,/g, ''))
      : volume
    // #endregion

    // #region tratamento da densidade
    let formattedDensity = density
      ? parseFloat(density.toString().replace(/,/g, ''))
      : density
    // #endregion

    const changeTonnes =
      formattedTonnes != olderTonnes && formattedTonnes !== null
    const changeVolumes =
      formattedVolume != olderVolume && formattedVolume !== null
    const changeDensity =
      formattedDensity != olderDensity && formattedDensity !== null

    if (
      (changeTonnes && formattedVolume !== null && formattedVolume > 0) ||
      (changeVolumes && formattedTonnes !== null && formattedTonnes > 0)
    ) {
      const localDensity = (
        (formattedTonnes || 1) / (formattedVolume || 1)
      ).toFixed(2)
      form.setFieldsValue({
        density: localDensity,
      })
      setDisableDensity(true)
      formattedDensity = localDensity
    } else if (
      (changeTonnes && formattedDensity !== null && formattedDensity > 0) ||
      (changeDensity && formattedTonnes !== null && formattedTonnes > 0)
    ) {
      const localVolume = (
        (formattedTonnes || 1) / (formattedDensity || 1)
      ).toFixed(2)
      form.setFieldsValue({
        volume: localVolume,
      })
      setDisableVolume(true)
      formattedVolume = localVolume
    } else if (
      (changeDensity && formattedVolume !== null && formattedVolume > 0) ||
      (changeVolumes && formattedDensity !== null && formattedDensity > 0)
    ) {
      const localTonnes = (
        (formattedDensity || 1) * (formattedVolume || 1)
      ).toFixed(2)
      form.setFieldsValue({
        tonnes: localTonnes / 10000,
      })
      setDisableTonnes(true)
      formattedTonnes = localTonnes / 10000
    }

    setOlderDensity(formattedDensity)
    setOlderVolume(formattedVolume)
    setOlderTonnes(formattedTonnes)
  }

  useEffect(() => {
    form.resetFields()
    if (Object.keys(record).length > 0) {
      form.setFieldsValue({
        density: _.get(record, 'Densidade'),
        volume: _.get(record, 'Volume'),
        tonnes: _.get(record, 'Toneladas'),
        code: _.get(record, 'CodReferencia'),
        description: _.get(record, 'Descricao'),
        firePlan: _.get(record, 'Parametro2'),
        cut: _.get(record, 'Parametro1'),
        localGroup: _.get(record, 'FrenteLocalGrupoID'),
        materialType: _.get(record, 'Parametro5'),
        input: 'M',
        active: _.get(record, 'Ativo'),
        materialSpecification: _.get(record, 'EspecificacaoMaterialID'),
      })
      setDisableVolume(true)
      setDisableDensity(true)
      setDisableTonnes(true)
    } else {
      form.setFieldsValue({
        code: sourceCode,
        tonnes: null,
        volume: null,
        density: null,
        input: 'M',
      })
    }
  }, [record, sourceCode])

  const onReset = () => {
    form.resetFields()
    form.setFieldsValue({
      code: sourceCode,
      tonnes: 0,
      volume: 0,
      density: 0,
      input: 'M',
    })
  }

  const onFinish = () => {
    handleSave(form)
  }

  const resetParams = () => {
    form.setFieldsValue({
      tonnes: null,
      volume: null,
      density: null,
    })

    setDisableDensity(false)
    setDisableTonnes(false)
    setDisableVolume(false)
  }

  return (
    <>
      <Form layout="vertical" form={form} name="SourceForm" onFinish={onFinish}>
        <Form.Item
          name="code"
          label={formatMessage({ id: 'source.label.code' })}
          rules={[
            {
              required: false,
              message: formatMessage({ id: 'source.code.validation' }),
            },
          ]}
        >
          <InputNumber disabled name="code" />
        </Form.Item>

        <Form.Item
          name="description"
          label={formatMessage({ id: 'source.label.description' })}
          rules={[
            {
              required: true,
              message: formatMessage({ id: 'source.description.validation' }),
            },
          ]}
        >
          <Input name="Descricao" />
        </Form.Item>

        <Form.Item
          name="firePlan"
          label={formatMessage({ id: 'source.label.firePlan' })}
          rules={[
            {
              required: false,
              message: formatMessage({ id: 'source.firePlan.validation' }),
            },
          ]}
        >
          <Input name="firePlan" />
        </Form.Item>

        <Form.Item
          name="cut"
          label={formatMessage({ id: 'source.label.cut' })}
          rules={[
            {
              required: false,
              message: formatMessage({ id: 'source.cut.validation' }),
            },
          ]}
        >
          <Input name="cut" />
        </Form.Item>

        <Form.Item
          name="localGroup"
          label={formatMessage({ id: 'destiny.label.localGroup' })}
          initialValue={1}
          //style={{ display: 'none' }}
          hidden={true}
          rules={[
            {
              required: false,
              message: formatMessage({ id: 'destiny.localGroup.validation' }),
            },
          ]}
        >
          <SelectLocalGroup />
        </Form.Item>

        <Form.Item
          name="materialSpecification"
          label={formatMessage({ id: 'source.label.materialSpecification' })}
          rules={[
            {
              required: true,
              // message: formatMessage({
              //   id: 'source.label.materialSpecification',
              // }),
            },
          ]}
        >
          <SelectMaterialEspecification
            onChange={value => {
              setFieldsValue({
                materialSpecification: value,
                materialType: null,
              })
              setEspecificationMaterial(value)
            }}
          />
        </Form.Item>

        <Form.Item
          name="materialType"
          label={formatMessage({ id: 'destiny.label.materialType' })}
          rules={[
            {
              required: true,
              message: formatMessage({ id: 'destiny.materialType.validation' }),
            },
          ]}
        >
          <SelectMaterialType
            disabled={!especificationMaterial}
            EspMaterialID={especificationMaterial}
          />
        </Form.Item>

        <Form.Item
          label={formatMessage({ id: 'source.label.tonnes' })}
          name="tonnes"
          rules={[
            {
              required: false,
              message: formatMessage({ id: 'source.tonnes.validation' }),
            },
          ]}
        >
          <Input
            disabled={disableTonnes}
            onChange={e => handleNumberMask(e.target.value, 'tonnes')}
            onBlur={handleFieldValues}
          />
        </Form.Item>

        <Form.Item
          label={formatMessage({ id: 'source.label.volume' })}
          name="volume"
          rules={[
            {
              required: false,
              message: formatMessage({ id: 'source.volume.validation' }),
            },
          ]}
        >
          <Input
            disabled={disableVolume}
            onChange={e => handleNumberMask(e.target.value, 'volume')}
            onBlur={handleFieldValues}
          />
        </Form.Item>

        <Form.Item
          label={formatMessage({ id: 'source.label.density' })}
          name="density"
          rules={[
            {
              required: false,
              message: formatMessage({ id: 'source.density.validation' }),
            },
          ]}
        >
          <Input
            disabled={disableDensity}
            onChange={e => handleNumberMask(e.target.value, 'density')}
            onBlur={handleFieldValues}
          />
        </Form.Item>

        <Button
          style={{ marginBottom: '10px' }}
          key="submit"
          onClick={resetParams}
          type={'primary'}
        >
          {formatMessage({ id: 'button.Reset' })}
        </Button>

        {/* <Form.Item
          style={{ marginBottom: '10px' }}
          name="type"
          label={formatMessage({ id: 'source.label.type' })}
          rules={[
            {
              required: false,
              message: formatMessage({ id: 'source.input.validation' }),
            },
          ]}
        >
          <Select size="default" onChange={onTypeChange}>
            <Option key="estoque" value="estoque">
              Estoque
            </Option>
            <Option key="patio" value="patio">
              Pátio
            </Option>
            <Option key="frenteDeLavra" value="frenteDeLavra">
              Frente de Lavra
            </Option>
          </Select>
        </Form.Item> */}

        <Form.Item
          style={{ marginBottom: '10px' }}
          name="input"
          label={formatMessage({ id: 'source.label.input' })}
          rules={[
            {
              required: false,
              message: formatMessage({ id: 'source.input.validation' }),
            },
          ]}
        >
          <Select size="default" disabled>
            <Option key="M" value="M">
              Manual
            </Option>
          </Select>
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

        <Button type="primary" htmlType="submit" className={styles.button}>
          OK
        </Button>
        <Button
          className={styles.button}
          htmlType="button"
          onClick={() => {
            onCancel()
            onReset()
          }}
        >
          {formatMessage({ id: 'button.Cancel' })}
        </Button>
      </Form>
    </>
  )
}
