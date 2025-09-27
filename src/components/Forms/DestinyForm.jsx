import React, { useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { Input, Form, InputNumber, Button, Select } from 'antd'
// #endregion

// #region import dos components
import SelectYesOrNo from '@/components/SelectYesOrNo'
import SelectLocalGroup from '@/components/Operations/SelectLocalGroup'
import SelectMaterialType from '@/components/Operations/SelectMaterialType'
import InputTonnes from '@/components/Equipments/InputTonnes'
import _ from 'lodash'
import styles from './index.less'
import { SelectMaterialEspecification } from '../Operations/SelectMaterialEspecification'

const { Option } = Select

const tailLayout = {
  wrapperCol: { offset: 8, span: 16 },
}

export default function DestinyForm(props) {
  const {
    handleSave,
    record,
    destinyCode,
    onTypeChange,
    close,
    onCancel,
  } = props

  const [form] = Form.useForm()
  const { setFieldsValue } = form

  const [especificationMaterial, setEspecificationMaterial] = useState(null)

  // #region effects
  useEffect(() => {
    //form.resetFields()
    if (Object.keys(record).length > 0) {
      form.setFieldsValue({
        code: _.get(record, 'CodReferencia'),
        description: _.get(record, 'Descricao'),
        localGroup: _.get(record, 'FrenteLocalGrupoID'),
        materialType: _.get(record, 'Parametro5'),
        tonnes: _.get(record, 'Toneladas'),
        active: _.get(record, 'Ativo'),
        materialSpecification: _.get(record, 'EspecificacaoMaterialID'),
      })
    } else {
      form.resetFields()
      form.setFieldsValue({
        code: destinyCode,
        tonnes: 0,
      })
    }
  }, [record, destinyCode])

  const onReset = () => {
    form.resetFields()
    form.setFieldsValue({
      code: destinyCode,
      tonnes: 0,
    })
  }

  const onFinish = () => {
    handleSave(form)
  }

  return (
    <>
      <Form
        layout="vertical"
        form={form}
        name="DestinyForm"
        onFinish={onFinish}
      >
        <Form.Item
          name="code"
          label={formatMessage({ id: 'destiny.label.code' })}
          rules={[
            {
              required: true,
              message: formatMessage({ id: 'destiny.code.validation' }),
            },
          ]}
        >
          <InputNumber disabled name="code" />
        </Form.Item>

        <Form.Item
          name="description"
          label={formatMessage({ id: 'destiny.label.description' })}
          rules={[
            {
              required: true,
              message: formatMessage({ id: 'destiny.description.validation' }),
            },
          ]}
        >
          <Input name="Descricao" />
        </Form.Item>

        <Form.Item
          name="localGroup"
          label={formatMessage({ id: 'destiny.label.localGroup' })}
          initialValue={1}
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
          name="tonnes"
          label={formatMessage({ id: 'destiny.label.tonnes' })}
          rules={[
            {
              required: false,
              message: formatMessage({ id: 'destiny.tonnes.validation' }),
            },
          ]}
        >
          <InputTonnes />
        </Form.Item>

        {/* <Form.Item
          name="type"
          label={formatMessage({ id: 'destiny.label.type' })}
          rules={[
            {
              required: false,
              message: formatMessage({ id: 'destiny.type.validation' }),
            },
          ]}
        >
          <Select size="default" onChange={onTypeChange}>
            <Option key="britador" value="britador">
              Britador
            </Option>
            <Option key="estoque" value="estoque">
              Estoque
            </Option>
            <Option key="pilhaEsteril" value="pilhaEsteril">
              Pilha Estéril
            </Option>
            <Option key="pilhaHomogeneizacao" value="pilhaHomogeneizacao">
              Pilha Homogeneização
            </Option>
            <Option key="pilhaPulmao" value="pilhaPulmao">
              Pilha Pulmão
            </Option>
            <Option key="pontoAlimentacao" value="pontoAlimentacao">
              Ponto Alimentação
            </Option>
          </Select>
        </Form.Item> */}

        <Form.Item
          name="active"
          label={formatMessage({ id: 'destiny.label.active' })}
          rules={[
            {
              required: true,
              message: formatMessage({ id: 'destiny.active.validation' }),
            },
          ]}
        >
          <SelectYesOrNo />
        </Form.Item>

        <Button className={styles.button} type="primary" htmlType="submit">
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
