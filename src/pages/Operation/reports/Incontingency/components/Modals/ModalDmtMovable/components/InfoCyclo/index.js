import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import { Typography } from 'antd'

const { Title } = Typography

export const InfoCyclo = ({ carregando, basculando }) => {
  const DataHoraInicio = _.get(carregando, 'DataHoraInicioOcorrencia')
  const DataHoraFim = _.get(basculando, 'DataHoraFimOcorrencia')
  const BasculaDescricao = _.get(basculando, 'OcorrenciaTipo')
  const CarregamentoDescricao = _.get(carregando, 'OcorrenciaTipo')

  if (!DataHoraInicio && !DataHoraFim) return null
  if (!BasculaDescricao && !CarregamentoDescricao) return null

  return (
    <Title level={5}>
      {`${CarregamentoDescricao} (${moment
        .utc(DataHoraInicio)
        .format(getDefaultDateTimeFormat())})   `}
      {`${BasculaDescricao} (${moment
        .utc(DataHoraFim)
        .format(getDefaultDateTimeFormat())})`}
    </Title>
  )
}
