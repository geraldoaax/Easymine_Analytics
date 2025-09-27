/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-redeclare */
/* eslint-disable no-nested-ternary */
// #region import do react, antd, dva e umi
import { memo, useState, useEffect } from 'react'
import {
  Input,
  notification,
  Form,
  Button,
} from 'antd'
import { formatMessage } from 'umi'
import { useSelector } from 'dva'
import _ from 'lodash'
// #endregion

// #region import dos components
import SelectOperationOccurrence from '@/components/Operations/SelectOperationOccurrence'
import InputNumberPlateMaintenanceWithName from '@/components/Maintenances/Users/InputNumberPlateMaintenanceWithName'
import SelectUserSectors from '@/components/Users/SelectUserSectors'
// #endregion

// #region styles
import {
  createNewTimelineOcurrence,
  getOcorrenceById,
} from '@/components/Timeline/components/TimelineOccurrence/services/api'
import styles from './index.less'
import moment from 'moment'
import { isNaNumber } from '@/utils/mathUtils'
// #endregion

// #region component
function FomrAddOccurrence({ equipmentID, onClose }) {
  const [form] = Form.useForm()
  const { validateFields, setFieldsValue } = form
  const [oldOperacaoID, setOldOperacaoID] = useState(null)
  const [oldLoginID, setOldLoginID] = useState(null)
  const [oldHorimetro, setOldHorimetro] = useState(null)
  const [oldObservacao, setOldObservacao] = useState(null)
  const dataRealtime = useSelector(state => state.socket.equipmentsRealtime)
  const [setorID, setSetorID] = useState(-1)
  const [operadorNome, setOperadorNome] = useState(null)

  // #region  const
  const [loading, setLoading] = useState(false)
  const { TextArea } = Input

  const GetPresisttedSectorID = () => {
    const CurrentSectorID = localStorage.getItem('CurrentSectorID')
    return isNaNumber(CurrentSectorID) ? 0 : Number(CurrentSectorID)
  }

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

  // #endregion

  function close() {
    form.resetFields()
    setLoading(false)
    setFieldsValue({
      EquipamentoID: equipmentID,
      OperacaoID: oldOperacaoID,
      LoginID: oldLoginID,
      Horimetro: oldHorimetro,
      Observacao: oldObservacao,
      DataHoraInicio: moment(),
    })
  }

  // #region functions
  async function handleOk() {
    setLoading(true)

    await validateFields()
      .then(async values => {
        const _values = { ...values, EquipamentoID: equipmentID }
        console.log('_values', _values)

        const result = AddOccurrence(_values)
      })
      .catch(errorInfo => {
        openNotificationWithIcon(
          'error',
          formatMessage({ id: 'occurrence.add.error', errorInfo })
        )
        setLoading(false)
      })
  }

  async function AddOccurrence(values) {
    setOldOperacaoID(values.OperacaoID)
    setOldLoginID(values.LoginID)
    setOldHorimetro(values.Horimetro)
    setOldObservacao(values.Observacao)

    const ocorrenceID = _.get(values, 'OcorrenciaID')
    if ((await validationToNotAllowHm(ocorrenceID)) === false) {
      if ((await ValidationToNotAllowAddWhenInHM()) === false) {
        const valorTipo = '#TIMELINE-ADD'
        const response = await createNewTimelineOcurrence({
          ...values,
          ValorTipo: valorTipo,
        })

        console.log('response', response)

        if (
          response.status !== 409 &&
          (response?.ControleHoraID !== null ||
            response?.ControleHoraID !== undefined)
        ) {
          openNotificationWithIcon(
            'success',
            formatMessage({ id: 'occurrence.add.success' })
          )

          close()
        }
      }
    }
  }

  async function validationToNotAllowHm(ocorrenceID) {
    let returValidate = false
    const result = await getOcorrenceById(ocorrenceID)
    const parentID = _.get(_.first(result), 'ParentID')
    const idCategoriasTempo = _.get(_.first(result), 'idCategoriasTempo')

    if (
      idCategoriasTempo === 6 ||
      parentID === 6 ||
      idCategoriasTempo === 7 ||
      parentID === 7
    ) {
      openNotificationWithIcon(
        'error',
        'Não é permitido adicionar uma ocorrência de manutenção, faça utilizando o acompanhamento de manutenção!'
      )
      returValidate = true
    }
    return returValidate
  }

  async function ValidationToNotAllowAddWhenInHM() {
    let returValidate = false

    const result = dataRealtime.filter(
      item => item.EquipamentoID === equipmentID
    )

    if (_.isArray(result)) {
      const ParentID = _.get(_.first(result), 'ParentID')
      const IdCategoriasTempo = _.get(_.first(result), 'idCategoriasTempo')
      if (
        IdCategoriasTempo === 6 ||
        ParentID === 6 ||
        IdCategoriasTempo === 7 ||
        ParentID === 7
      ) {
        openNotificationWithIcon(
          'error',
          'Não é permitido adicionar uma ocorrência, faça liberação de manutenção utilizando o acompanhamento de manutenção!'
        )
        returValidate = true
      }
    }
    return returValidate
  }

  function handleCancel() {
    form.resetFields()
  }
  // #endregion

  // #region useeffects
  useEffect(() => {
    if (equipmentID !== null) {
      setFieldsValue({
        EquipamentoID: equipmentID,
        DataHoraInicio: moment(),
      })
    }
  }, [equipmentID])
  // #endregion

  useEffect(() => {
    const id = GetPresisttedSectorID()

    setSetorID(id)

    if (id !== 0) {
      setFieldsValue({
        UsuarioSetorID: id,
      })
    }

  }, [equipmentID])

  useEffect(() => {
    const equipamento = dataRealtime.filter(
      ({ EquipamentoID }) => EquipamentoID === equipmentID
    )
    const operador = _.get(_.first(equipamento), 'Operador')
    setOperadorNome(operador)
  }, [dataRealtime])

  return (
    <Form layout="vertical" form={form} name="ModalAddOccurrenceForm">

      <Form.Item
        name="UsuarioSetorID"
        label={
          formatMessage({ id: 'sector.title' })
        }
        rules={[{ required: false }]}
        hidden={setorID !== 0}
      >
        <SelectUserSectors onChange={(id) => { setSetorID(id); setFieldsValue({ UsuarioSetorID: id }) }} />
      </Form.Item>

      <Form.Item
        name="OcorrenciaID"
        label={formatMessage({ id: 'flow.description.occurrence' })}
        rules={[
          {
            required: true,
            message: formatMessage({ id: 'equipment.tag.placeholder' }),
          },
        ]}
      >
        <SelectOperationOccurrence
          EquipamentoID={equipmentID}
          SetorID={setorID}
        />
      </Form.Item>
      <Form.Item
        name="UsuarioID"
        label={formatMessage({ id: 'user.plate.operator' })}
        rules={[{ required: false }]}
      >
        <InputNumberPlateMaintenanceWithName defaultName={operadorNome} />
      </Form.Item>
      <Form.Item
        name="Observacao"
        label={formatMessage({ id: 'occurrence.label.observation' })}
        rules={[
          {
            required: false,
            message: formatMessage({ id: 'occurrence.label.observation' }),
          },
        ]}
      >
        <TextArea
          name="observation"
          className={styles.inputStyle}
          rows={3}
        ></TextArea>
      </Form.Item>
      <Button
        key="submit"
        onClick={() => {
          if (!loading) {
            handleOk()
          }
        }}
        type="primary"
        disabled={loading}
      >
        {formatMessage({ id: 'component.titleButton.Save' })}
      </Button>
    </Form>
  )
}
// #endregion

// #region export component
export default memo(FomrAddOccurrence)
// #endregion
