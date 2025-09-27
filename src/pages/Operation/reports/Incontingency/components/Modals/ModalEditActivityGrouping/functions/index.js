import moment from 'moment'
import { formatMessage } from 'umi'
import {
  ExcludeDisregardTrips,
  AddActivity,
  EditTrips,
  ToConsiderDisregardTrips,
} from './../services/api'
import { openNotificationWithIcon } from '@/utils/notifications'

export function getControleHoraIDs(record) {
  return record?.Ocorrencias.map(ocorrencia => ocorrencia.ControleHoraID).join(
    ','
  )
}

export function getIsCarga(record) {
  return record?.ValorTipo
    ? record.ValorTipo == 'CARGA'
      ? true
      : false
    : false
}

// export function getControleHorasBascula(record) {
//   const ocorrencia = record?.Ocorrencias.find(
//     ocorrencia => ocorrencia.OcorrenciaTipoID === 10
//   )
//   return ocorrencia ? ocorrencia.ControleHoraID : ''
// }

export function formatDate(inputDate) {
  if (!inputDate) return null
  return moment.utc(inputDate).format('YYYYMMDD HH:mm:ss')
}

export async function handleConsiderCycle(
  record,
  setLoading,
  handleCancel,
  Search
) {
  const ControleHorasBascula = record.ControleHoraIDBascula
  if (!ControleHorasBascula) {
    openNotificationWithIcon(
      'error',
      formatMessage({ id: 'controllHourConsider.error' })
    )
    setLoading(false)

    return
  } else {
    setLoading(true)

    await ToConsiderDisregardTrips({
      CicloID: record?.CICLOID,
      ControleHorasBascula,
    })
      .then(response => {
        if (
          _.get(response, 'status') !== 401 &&
          _.get(response, 'status') !== 409
        ) {
          if (response.message === 'controllHourConsider.error' || !response) {
            openNotificationWithIcon(
              'error',
              formatMessage({ id: 'controllHourConsider.error' })
            )
            setLoading(false)
          } else {
            openNotificationWithIcon(
              'success',
              formatMessage({ id: 'controllHourConsider.success' })
            )
            setLoading(false)

            handleCancel()
            Search()
            //LoadByCyclo(record)
          }
        }
      })
      .catch(errorInfo => {
        openNotificationWithIcon(
          'error',
          formatMessage({ id: 'controllHourExclude.error', errorInfo })
        )
      })
      .finally(() => {
        setLoading(false)
      })
  }
}

export async function handleExcludeDisregard(
  record,
  setLoading,
  setOpen,
  handleCancel,
  Delete
) {
  const ControleHoraIDs = getControleHoraIDs(record)

  const ControleHorasBascula = record.ControleHoraIDBascula
  const isCarga = getIsCarga(record)

  const DataHoraFimOcorrencia = formatDate(
    record?.Ocorrencias.find(ocorrencia => ocorrencia.OcorrenciaTipoID === 10)
      ?.DataHoraFimOcorrencia
  )
  const DataHoraInicioOcorrencia = formatDate(
    record?.Ocorrencias.find(ocorrencia => ocorrencia.OcorrenciaTipoID === 10)
      ?.DataHoraInicioOcorrencia
  )

  if (
    (!ControleHoraIDs,
    !ControleHorasBascula,
    !DataHoraFimOcorrencia,
    !DataHoraInicioOcorrencia)
  ) {
    openNotificationWithIcon(
      'error',
      formatMessage({ id: 'controllHourExclude.error' })
    )
    setLoading(false)
    setOpen(false)
    return
  } else {
    setLoading(true)

    await ExcludeDisregardTrips({
      DataHoraFimOcorrencia,
      DataHoraInicioOcorrencia,
      ControleHoraIDs,
      ControleHorasBascula,
      CicloID: record?.CICLOID,
      isCarga,
    })
      .then(response => {
        if (
          _.get(response, 'status') !== 401 &&
          _.get(response, 'status') !== 409
        ) {
          if (response.message === 'controllHourExclude.error' || !response) {
            openNotificationWithIcon(
              'error',
              formatMessage({ id: 'controllHourExclude.error', errorInfo })
            )
            setLoading(false)
            setOpen(false)
          } else {
            openNotificationWithIcon(
              'success',
              formatMessage({ id: 'controllHourExclude.success' })
            )
            setLoading(false)
            setOpen(false)
            handleCancel()
            Delete()
          }
        }
      })
      .catch(errorInfo => {
        openNotificationWithIcon(
          'error',
          formatMessage({ id: 'controllHourExclude.error', errorInfo })
        )
      })
      .finally(() => {
        setLoading(false)
        setOpen(false)
      })
  }
}

export function handleAddActivityOk(setLoading, form1, setControlActivityAdd, registerSameDistance) {
  setLoading(true)
  form1
    .validateFields()
    .then(async values => {
      await AddActivity({
        ...values,
        CentroCustoClassificacaoID: values.CentroCustoClassificacao,
        OrigemIDs: JSON.stringify([values.OrigemID]),
        Description: '...',
        Codigo: '...',
        AddDestination: false,
        FrenteSituacaoID: false,
        FrenteTipoID: 1,  
        DistanciaVazio: registerSameDistance ? values.JourneyDistance : values.DistanciaVazio,
        DistanciaTotal: +values.JourneyDistance + +(registerSameDistance ? values.JourneyDistance : values.DistanciaVazio),
      }).then(response => {
        if (response.message === 'activity.add.success') {
          openNotificationWithIcon(
            'success',
            formatMessage({ id: 'activity.add.success' })
          )

          setControlActivityAdd(true)
        }
      })
    })
    .catch(errorInfo => {
      openNotificationWithIcon(
        'error',
        formatMessage({ id: 'activity.add.error', errorInfo })
      )
    })
    .finally(() => {
      setLoading(false)
    })
}

function validateDMTandMass({ EmptyDMT, FullDMT, Mass }, record) {
  const DMTVazioAnterior = record?.DistanciaVazioMetros
    ? record.DistanciaVazioMetros
    : 0
  const DMTVazio = EmptyDMT !== DMTVazioAnterior ? EmptyDMT : DMTVazioAnterior

  const DMTCheioAnterior = record?.DistanciaCheioMetros
    ? record.DistanciaCheioMetros
    : 0
  const DMTCheio = FullDMT !== DMTCheioAnterior ? FullDMT : DMTCheioAnterior

  const MassAnterior = record?.Massa ? record.Massa : 0
  const Massa = Mass !== MassAnterior ? Mass : MassAnterior

  // não alterou o valor
  if (
    DMTVazio === DMTVazioAnterior &&
    DMTCheio === DMTCheioAnterior &&
    Massa === MassAnterior
  ) {
    return {}
  }

  return { DMTVazio, DMTCheio } // a massa vai ser enviada pelo values
}

export function handleEditActivityCycleOk(
  record,
  form2,
  setLoading,
  UpdateFullData,
  Search,
  handleCancel
) {
  setLoading(true)
  form2
    .validateFields()
    .then(async values => {
      const notUpdatedDMTmass =
        record?.OperadorID === +values.UsuarioID &&
        record.Massa === values.Mass &&
        record.DistanciaVazioMetros === values.EmptyDMT &&
        record.DistanciaCheioMetros === values.FullDMT
      const notUpdatedFrenteID = record.FrenteID === +values.FrenteID
      if (notUpdatedFrenteID && notUpdatedDMTmass) {
        openNotificationWithIcon(
          'warning',
          formatMessage({ id: 'controllHourEdit.warning.values' })
        )
        setLoading(false)
        return
      }

      if (+values.FrenteID === 0) {
        openNotificationWithIcon(
          'error',
          formatMessage({ id: 'controllHourEdit.error.frontid' })
        )
        const error = new Error('Erro')
        throw error // Lançar a exceção
      }
      const valuesDMT = validateDMTandMass(values, record)
      const CicloID = record?.CICLOID
      const ControleHoraIDs = getControleHoraIDs(record)
      const ControleHorasBascula = record.ControleHoraIDBascula

      const result = await EditTrips({
        ...values,
        ControleHoraIDs,
        ControleHorasBascula,
        CicloID,
        OnlyActivity: notUpdatedDMTmass,
        Mass_old: record?.Massa,
        EmptyDMT_old: record.DistanciaVazioMetros,
        FullDMT_old: record.DistanciaCheioMetros,
        EquipamentoID: record?.EquipamentoID,
        DataHoraFim: record?.DataHoraFim
          ? moment(record?.DataHoraFim)
              .utc(false)
              .format('YYYY-MM-DD HH:mm:ss.SSS')
          : null,
        ...valuesDMT,
        FrenteID_old: record.FrenteID,
        Operador_old: record.OperadorID,
      })

      const message = _.get(result, 'message')

      if (typeof message !== 'string' || message.includes('error')) {
        setLoading(false)
        return
      }

      UpdateFullData(prevFullData => {
        return prevFullData.map(item => {
          if (item.CicloID === CicloID) {
            return {
              ...item,
              DistanciaVazioMetros: _.get(valuesDMT, 'DMTVazio'),
              DistanciaCheioMetros: _.get(valuesDMT, 'DMTCheio'),
              Massa: _.get(values, 'Mass'),
            }
          }
          return item
        })
      })

      Search()
      openNotificationWithIcon(
        'success',
        formatMessage({ id: 'controllHourEdit.success' })
      )

      handleCancel()
    })
    .catch(errorInfo => {
      openNotificationWithIcon(
        'error',
        formatMessage({ id: 'controllHourEdit.error' })
      )
    })
    .finally(() => {
      setLoading(false)
    })
}

export function setDefaultValues(form1, form2, record) {
  form1.setFieldsValue({
    CentroCustoClassificacaoID: record?.CentroCustoClassificacaoID,
    materialTypeID: +record?.MaterialID,
    OrigemID: +record?.FrenteLocalOrigemID,
    DestinoID: +record?.FrenteLocalDestinoID,
    JourneyDistance: 0,
    equipment: null,
  })
  form2.setFieldsValue({
    FrenteID: record?.FrenteID.toString(),
    Mass: record?.Massa,
    EmptyDMT: record?.DistanciaVazioMetros ? record.DistanciaVazioMetros : 0,
    FullDMT: record?.DistanciaCheioMetros ? record.DistanciaCheioMetros : 0,
    UsuarioID: record?.OperadorID.toString(),
    Count: 1,
    EquipamentoCargaID: record?.EquipamentoCargaID,
  })
}
