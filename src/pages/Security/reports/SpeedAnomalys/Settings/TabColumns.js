import {
  createChooseMenu,
  formatDateTime,
  formatYesNo,
  searchType,
} from '@/utils/report/tableUtils'
import moment from 'moment'
import { formatMessage } from 'umi'

// #region icons
import { EnvironmentFilled, EditOutlined } from '@ant-design/icons'
// #endregion icons

export const tabColumns = [
  {
    titleId: 'field.speedAnomalys.equipment',
    name: 'Equipamento',
    type: searchType.text,
    width: 150,
    fixed: 'left',
  },
  {
    titleId: 'field.speedAnomalys.name',
    name: 'Nome',
    type: searchType.text,
    width: 250,
    fixed: 'left',
  },
  {
    titleId: 'field.speedAnomalys.climateArea',
    name: 'Area',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.speedAnomalys.climate',
    name: 'Clima',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.speedAnomalys.date',
    name: 'Data',
    type: searchType.date,
    width: 150,
  },
  {
    titleId: 'field.speedAnomalys.shift',
    name: 'Turno',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.speedAnomalys.speed',
    name: 'Velocidade',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.speedAnomalys.speedMin',
    name: 'VelocidadeMin',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.speedAnomalys.speedMax',
    name: 'VelocidadeMax',
    type: searchType.text,
    width: 150,
  },
  // {
  //   titleId: 'field.speedAnomalys.latitude',
  //   name: 'Latitude',
  //   type: searchType.text,
  //   width: 150,
  // },
  // {
  //   titleId: 'field.speedAnomalys.longitude',
  //   name: 'Longitude',
  //   type: searchType.text,
  //   width: 150,
  // },

  // {
  //   titleId: 'field.speedAnomalys.equipmentModel',
  //   name: 'EquipamentoModelo',
  //   type: searchType.text,
  // },
  // {
  //   titleId: 'field.speedAnomalys.equipmentType',
  //   name: 'EquipamentoTipo',
  //   type: searchType.text,
  // },
  // {
  //   titleId: 'field.speedAnomalys.tracker',
  //   name: 'Rastreamento',
  //   type: searchType.text,
  // },
]

export const tabColumnsMap = item => {
  const { Data } = item

  return {
    ...item,
    Data: formatDateTime(item['Data']),
    Infracao: item['InfracaoID'],
    Latitude: item['Latitude'],
    Longitude: item['Longitude'],
    EquipamentoModelo: item['EquipamentoModelo'],
    EquipamentoTipo: item['EquipamentoTipo'],
    Rastreamento: item['Rastreamento'],
  }
}
