import React, { useState, useEffect, memo, useForm } from 'react';
// import { Form } from '@ant-design/compatible';
import '@ant-design/compatible/assets/index.css';
import { Input, notification, Checkbox, InputNumber, Form } from 'antd';
import { useDispatch, useSelector } from 'dva';
import { formatMessage } from 'umi';
import _ from 'lodash';
import SelectEquipmentsType from '@/components/Equipments/SelectEquipmentsType';
import SelectEquipmentsClassification from '@/components/Equipments/SelectEquipmentsClassification';
import SelectEquipmentsModel from '@/components/Equipments/SelectEquipmentsModel';
import SelectEquipmentsRenting from '@/components/Equipments/SelectEquipmentsRenting';
import SelectEquipmentsProprietary from '@/components/Equipments/SelectEquipmentsProprietary';
import SelectEquipmentsTracking from '@/components/Equipments/SelectEquipmentsTracking';
import InputAddTagNumber from '@/components/Equipments/InputAddTagNumber';
import InputAddPlate from '@/components/Equipments/InputAddPlate';
import InputAddChassis from '@/components/Equipments/InputAddChassis';
import InputAddSapCod from '@/components/Equipments/InputAddSapCod';
// import { createEquipment, updateEquipment, listEquipments } from '../../services/api';

function ModalEquipment() {
  const [form] = Form.useForm();

  // const dispatch = useDispatch();
  // const {
  //   validateFields,
  //   resetFields,
  //   getFieldDecorator,
  //   getFieldsError,
  //   setFieldsValue,
  //   getFieldValue,
  // } = form;

  // const classificationID = getFieldValue('EquipamentoClassificacaoID');

  const [confirmLoading, setConfirmLoading] = useState(false);

  // const openNotificationWithIcon = (type, returnMenssage, returnDescription) => {
  //   notification[type]({
  //     message: returnMenssage,
  //     description: returnDescription,
  //   });
  // };

  // async function handleOk() {
  //   setConfirmLoading(true);
  //   const EquipamentoID = _.get(equipment, 'EquipamentoID');
  //   const CapacidadeCarga = 0;

  //   validateFields(async (err, values) => {
  //     if (values.EquipamentoClassificacaoID === 24 && values.M3 <= 0) {
  //       form.setFields({
  //         M3: {
  //           value: values.M3,
  //           errors: [new Error(formatMessage({ id: 'equipment.m3.validation' }))],
  //         },
  //       });
  //       setConfirmLoading(false);
  //       getFieldsError();
  //       return;
  //     }
  //     if (err) {
  //       setConfirmLoading(false);
  //       getFieldsError();
  //       return;
  //     }
  //     if (equipment) {
  //       try {
  //         await updateEquipment({
  //           ...values,
  //           EquipamentoID,
  //         });
  //         openNotificationWithIcon('success', formatMessage({ id: 'equipment.update.success' }));
  //         setTimeout(() => {
  //           dispatch(closeModal());
  //           setConfirmLoading(false);
  //         }, 2000);
  //       } catch (ex) {
  //         openNotificationWithIcon('error', formatMessage({ id: 'equipment.update.success' }));
  //       } finally {
  //         setConfirmLoading(false);
  //       }
  //     } else {
  //       try {
  //         if (values.EquipamentoClassificacaoID === 24) {
  //           await createEquipment({
  //             ...values,
  //             CapacidadeCarga,
  //           });
  //         } else {
  //           await createEquipment({
  //             ...values,
  //           });
  //         }
  //         openNotificationWithIcon('success', formatMessage({ id: 'equipment.add.success' }));
  //         setTimeout(() => {
  //           dispatch(closeModal());
  //           setConfirmLoading(false);
  //         }, 2000);
  //       } catch (ex) {
  //         openNotificationWithIcon('error', formatMessage({ id: 'equipment.add.error' }));
  //       } finally {
  //         setConfirmLoading(false);
  //       }
  //     }
  //   });
  // }

  // useEffect(() => {
  //   async function getEquipments() {
  //     const result = await listEquipments();
  //     const elemento = result
  //       ? result.data.filter(equipamento => equipamento.EquipamentoID === equipment)
  //       : null;
  //     setFieldsValue({
  //       EquipamentoID: _.get(elemento[0], 'EquipamentoID'),
  //       TagPrefixo: _.get(elemento[0], 'TagPrefixo'),
  //       TagNumero: _.get(elemento[0], 'TagNumero'),
  //       Ano: _.get(elemento[0], 'Ano'),
  //       Chassis: _.get(elemento[0], 'chassis'),
  //       CodSAP: _.get(elemento[0], 'CodSAP'),
  //       Placa: _.get(elemento[0], 'Placa'),
  //       CapacidadeTanque: _.get(elemento[0], 'CapacidadeTanque'),
  //       CapacidadeCarga: _.get(elemento[0], 'CapacidadeCarga'),
  //       CargaMinerio: _.get(elemento[0], 'CargaMinerio'),
  //       CargaEsteril: _.get(elemento[0], 'CargaEsteril'),
  //       CapacidadeConcha: _.get(elemento[0], 'CapacidadeConcha'),
  //       TaraNominal: _.get(elemento[0], 'TaraNominal'),
  //       M3: _.get(elemento[0], 'M3'),
  //       LitrosHora: _.get(elemento[0], 'LitrosHora'),
  //       Horimetro: _.get(elemento[0], 'Horimetro'),
  //       Odometro: _.get(elemento[0], 'Odometro'),
  //       EquipamentoTipoID: _.get(elemento[0], 'EquipamentoTipoID'),
  //       EquipamentoClassificacaoID: _.get(elemento[0], 'EquipamentoClassificacaoID'),
  //       EquipamentoModeloID: _.get(elemento[0], 'EquipamentoModeloID'),
  //       EquipamentoLocatarioID: _.get(elemento[0], 'EquipamentoLocatarioID'),
  //       EquipamentoProprietarioID: _.get(elemento[0], 'EquipamentoProprietarioID'),
  //       EquipamentoTipoRastreamentoID: _.get(elemento[0], 'EquipamentoTipoRastreamentoID'),
  //       Ativo: _.get(elemento[0], 'Ativo'),
  //     });
  //   }
  //   if (typeof equipment === 'number') {
  //     getEquipments();
  //   } else if (visible) {
  //     setFieldsValue({
  //       EquipamentoID: _.get(equipment, 'EquipamentoID'),
  //       TagPrefixo: _.get(equipment, 'TagPrefixo'),
  //       TagNumero: _.get(equipment, 'TagNumero'),
  //       Ano: _.get(equipment, 'Ano'),
  //       Chassis: _.get(equipment, 'chassis'),
  //       CodSAP: _.get(equipment, 'CodSAP'),
  //       Placa: _.get(equipment, 'Placa'),
  //       CapacidadeTanque: _.get(equipment, 'CapacidadeTanque'),
  //       CapacidadeCarga: _.get(equipment, 'CapacidadeCarga'),
  //       CargaMinerio: _.get(equipment, 'CargaMinerio'),
  //       CargaEsteril: _.get(equipment, 'CargaEsteril'),
  //       CapacidadeConcha: _.get(equipment, 'CapacidadeConcha'),
  //       TaraNominal: _.get(equipment, 'TaraNominal'),
  //       M3: _.get(equipment, 'M3'),
  //       LitrosHora: _.get(equipment, 'LitrosHora'),
  //       Horimetro: _.get(equipment, 'Horimetro'),
  //       Odometro: _.get(equipment, 'Odometro'),
  //       EquipamentoTipoID: _.get(equipment, 'EquipamentoTipoID'),
  //       EquipamentoClassificacaoID: _.get(equipment, 'EquipamentoClassificacaoID'),
  //       EquipamentoModeloID: _.get(equipment, 'EquipamentoModeloID'),
  //       EquipamentoLocatarioID: _.get(equipment, 'EquipamentoLocatarioID'),
  //       EquipamentoProprietarioID: _.get(equipment, 'EquipamentoProprietarioID'),
  //       EquipamentoTipoRastreamentoID: _.get(equipment, 'EquipamentoTipoRastreamentoID'),
  //       Ativo: _.get(equipment, 'Ativo'),
  //     });
  //   }
  // }, [visible]);

  return (
    <div>
      <Form layout="vertical" form={form} name="FormEquipmentRegister">
        <h3>{formatMessage({ id: 'equipment.title.equipmentData' })}:</h3>
        {/* {equipment ? (
          <>
            <Form.Item
              name="EquipamentoID"
              label={formatMessage({ id: 'equipment.form.equipmentID' })}
              rules={[{ required: true }]}
            >
              <Input disabled name="EquipamentoID" />
            </Form.Item>
          </>
        ) : null} */}
        <Form.Item
          name="TagPrefixo"
          label={formatMessage({ id: 'equipment.form.tagPrefix' })}
          rules={[{ required: true }]}
        >
          <Input disabled name="TagPrefixo" />
        </Form.Item>
        <Form.Item
          name="TagNumero"
          label={formatMessage({ id: 'equipment.form.tagNumber' })}
          rules={[{ required: true }]}
        >
          <InputAddTagNumber />
        </Form.Item>
        <Form.Item
          name="Ano"
          label={formatMessage({ id: 'equipment.form.year' })}
          rules={[{ required: true }]}
        >
          <InputNumber type="number" name="Ano" min={1} max={9999} />
        </Form.Item>
        <Form.Item
          name="Chassis"
          label={formatMessage({ id: 'equipment.form.chassis' })}
          rules={[{ required: true }]}
        >
          <InputAddChassis />
        </Form.Item>
        <Form.Item
          name="CodSAP"
          label={formatMessage({ id: 'equipment.form.sapCod' })}
          rules={[{ required: true }]}
        >
          <InputAddSapCod />
        </Form.Item>
        <Form.Item
          name="EquipamentoTipoID"
          label={formatMessage({ id: 'equipment.form.equipmentType' })}
          rules={[{ required: true }]}
        >
          <SelectEquipmentsType />
        </Form.Item>

        <Form.Item
          name="EquipamentoClassificacaoID"
          label={formatMessage({ id: 'equipment.form.classification' })}
          rules={[{ required: true }]}
        >
          <SelectEquipmentsClassification />
        </Form.Item>
        <Form.Item
          name="EquipamentoModeloID"
          label={formatMessage({ id: 'equipment.form.model' })}
          rules={[{ required: true }]}
        >
          <SelectEquipmentsModel />
        </Form.Item>
        <Form.Item
          name="EquipamentoLocatarioID"
          label={formatMessage({ id: 'equipment.form.renting' })}
          rules={[{ required: true }]}
        >
          <SelectEquipmentsRenting />
        </Form.Item>
        <Form.Item
          name="EquipamentoProprietarioID"
          label={formatMessage({ id: 'equipment.form.proprietary' })}
          rules={[{ required: true }]}
        >
          <SelectEquipmentsProprietary />
        </Form.Item>
        <h3>{formatMessage({ id: 'equipment.title.vehicleInformation' })}:</h3>
        <Form.Item
          name="Placa"
          label={formatMessage({ id: 'equipment.form.plate' })}
          rules={[{ required: true }]}
        >
          <InputAddPlate />
        </Form.Item>
        <Form.Item
          name="CapacidadeTanque"
          label={formatMessage({ id: 'equipment.form.maxCapacityTank' })}
          rules={[{ required: true }]}
        >
          <Input type="number" name="CapacidadeTanque" />
        </Form.Item>
        {/* {classificationID === 22 ? null : (
          <>
            <Form.Item
              name="CapacidadeCarga"
              label={formatMessage({ id: 'equipment.form.maxCapacity' })}
              rules={[{ required: true }]}
            >
              <Input type="number" name="CapacidadeCarga" />
            </Form.Item>
            <Form.Item
              name="CargaMinerio"
              label={formatMessage({ id: 'equipment.form.maxCapacityOre' })}
              rules={[{ required: false }]}
            >
              <Input type="number" name="CargaMinerio" />
            </Form.Item>
            <Form.Item
              name="CargaEsteril"
              label={formatMessage({ id: 'equipment.form.maxCapacitySterile' })}
              rules={[{ required: false }]}
            >
              <Input type="number" name="CargaEsteril" />
            </Form.Item>
          </>
        )} */}
        {/* {classificationID !== 22 ? null : (
          <>
            <Form.Item
              name="CapacidadeConcha"
              label={formatMessage({ id: 'equipment.form.maxCapacityShell' })}
              rules={[{ required: false }]}
            >
              <Input disabled={classificationID !== 22} type="number" name="CapacidadeConcha" />
            </Form.Item>
          </>
        )} */}
        <Form.Item
          name="TaraNominal"
          label={formatMessage({ id: 'equipment.form.tare' })}
          rules={[{ required: true }]}
        >
          <Input type="number" name="TaraNominal"></Input>
        </Form.Item>
        <Form.Item
          name="M3"
          label={formatMessage({ id: 'equipment.form.cubicMeters' })}
          rules={[{ required: true }]}
        >
          <Input type="number" name="M3" />
        </Form.Item>
        <Form.Item
          name="LitrosHora"
          label={formatMessage({ id: 'equipment.form.LitersHour' })}
          rules={[{ required: true }]}
        >
          <Input type="number" name="LitrosHora" />
        </Form.Item>

        <h3>{formatMessage({ id: 'equipment.title.configurations' })}:</h3>
        <Form.Item
          name="Horimetro"
          label={formatMessage({ id: 'equipment.form.hourMeter' })}
          rules={[{ required: true }]}
        >
          <Input type="number" name="Horimetro" />
        </Form.Item>
        <Form.Item
          name="Odometro"
          label={formatMessage({ id: 'equipment.form.odometer' })}
          rules={[{ required: true }]}
        >
          <Input type="number" name="Odometro" />
        </Form.Item>
        <Form.Item
          name="EquipamentoTipoRastreamentoID"
          label={formatMessage({ id: 'equipment.form.tracking' })}
          rules={[{ required: true }]}
        >
          <SelectEquipmentsTracking />
        </Form.Item>

        {/* <FormItem>
          {getFieldDecorator('Ativo', {
            valuePropName: 'checked',
            // rules: [{ validator: checkCheckBox }],
          })(<Checkbox>Ativo</Checkbox>)}
        </FormItem> */}
      </Form>
    </div>
  );
}

export default memo(ModalEquipment);
