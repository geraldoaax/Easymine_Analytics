import { notification } from 'antd'
import { useSelector } from 'dva'
import _ from 'lodash'
import moment from 'moment'
import { createContext, useEffect, useState } from 'react'
import { fetch } from '../services/api'

// #region create context
export const ReportContext = createContext({
  setTabValue: () => {},
})

const openNotificationWithIcon = (type, returnMenssage, returnDescription) => {
  notification[type]({
    message: returnMenssage,
    description: returnDescription,
  })
}

const ReportProvider = ({ children }) => {
  const [data, setData] = useState([])
  const [dataFull, setDataFull] = useState([])

  const [dataEquipament, setDataEquipament] = useState([])
  const [dataEquipamentTracker, setDataEquipamentTracker] = useState([])
  const [dataEquipamentArea, setDataEquipamentArea] = useState([])
  const [dataObject, setDataObject] = useState({})

  const [executeGet, setExecuteGet] = useState(false)
  const [visibleFilters, SetVisibleFilters] = useState(true)
  const [loading, setLoading] = useState(false)

  const currentUser = useSelector(state => state.user.currentUser)
  const [currentPage, setCurrentPage] = useState(0)
  const perPage = 201
  const [totalAll, setTotalAll] = useState(10)
  const [dataProcess, setDataProcess] = useState([])
  const [progressPercent, setProgressPercent] = useState(0)
  const [totalPageCal, setTotalPageCal] = useState(2)
  const [repeatExec, setRepeatExec] = useState(false)
  const [autoExec, setAutoExec] = useState(false)
  const [showPrint, setShownPrint] = useState(false)
  const [showExcel, setShownExcel] = useState(false)
  const [tabValue, setTabValue] = useState(1)

  const [equipament, setEquipament] = useState('TODOS')
  const [infraction, setInfraction] = useState([])

  const [dateStart, setDateStart] = useState(null)
  const [dateEnd, setDateEnd] = useState(null)
  const [sectorId, setSectorId] = useState(null)
  const [shiftID, setshiftID] = useState(-1)
  const [equipmentClassificationId, setEquipmentClassificationId] = useState(-1)
  const [equipmenTypeId, setEquipmenTypeId] = useState(-1)
  const [equipmenTypeTrackId, setEquipmenTypeTrackId] = useState(-1)
  const [equipmentId, setEquipmentId] = useState(-1)

  const [equipmentModelId, setEquipmentModelId] = useState(-1)
  const [equipmentTypeId, setEquipmentTypeId] = useState(-1)
  const [areaSecurityId, setAreaSecurityId] = useState(-1)

  const UpdateTotalAll = async data => {
    setTotalAll(data)
  }

  const UpdateTotalPageCal = async data => {
    setTotalPageCal(data)
  }

  const UpdateProgressPercent = async dataEquipament => {
    if (dataEquipament) {
      const currentTotal = parseFloat(dataEquipament)
      const media = ((currentTotal / totalAll) * 100).toFixed(0)
      if (!_.isNaN(media) || media <= 100) {
        setProgressPercent(media)
      }
    }
  }

  const UpdateDataProcess = async data => {
    await UpdateProgressPercent(data.length)
    await setDataProcess(data)
  }

  const UpdateCurrentPage = async data => {
    setCurrentPage(data)
  }

  const UpdateExecuteGet = async data => {
    setExecuteGet(data)
  }

  const UpdateRepeatExec = async data => {
    setRepeatExec(data)
  }

  const UpdateData = async data => {
    setData(data)
  }

  const UpdateAutoExec = async () => {
    setAutoExec(!autoExec)
  }

  const resetConst = async () => {
    await UpdateCurrentPage(0)
    await UpdateTotalAll(10)
    await UpdateProgressPercent(0)
    await UpdateData([])
    await UpdateDataProcess([])
  }

  const FirstGetData = async () => {
    const userId = currentUser.UsuarioID

    const dataFilter = {
      equipmentId,
      equipmentClassificationId,
      equipmentModelId,
      equipmentTypeId,
      equipmenTypeTrackId,
      sectorId,
      userId,
      shiftID,
    }

    setDataObject(dataFilter)

    const result = await fetch({
      equipmentId,
      dateStart,
      dateEnd,
      equipmentClassificationId,
      equipmentModelId,
      equipmentTypeId,
      equipmenTypeTrackId,
      sectorId,
      userId,
      shiftID,
    })

    if (_.isEmpty(result) === false) {
      await UpdateDataProcess(result)
      result.forEach(item => {
        if (item['Data']) {
          item['Data'] = moment.utc(item['Data']).format('DD/MM/YYYY HH:mm:ss')
        } else {
          item['Data'] = '-'
        }
        if (item['VelocidadeMin']) {
          item['VelocidadeMin'] = item['VelocidadeMin']
        } else {
          item['VelocidadeMin'] = '-'
        }
        if (item['Turno']) {
          item['Turno'] = item['Turno']
        } else {
          item['Turno'] = 'SEM TURNO'
        }
        if (item['InfracaoID']) {
          item['InfracaoID'] = item['InfracaoID']
        } else {
          item['InfracaoID'] = 'SEM INFRAÇÃOID'
        }
        if (item['Area']) {
          item['Area'] = item['Area']
        } else {
          item['Area'] = 'SEM ÁREA'
        }
        if (item['Clima']) {
          item['Clima'] = item['Clima']
        } else {
          item['Clima'] = 'SEM CLIMA'
        }
        if (item['Nome']) {
          item['Nome'] = item['Nome']
        } else {
          item['Nome'] = 'SEM NOME'
        }
        if (item['Equipamento']) {
          item['Equipamento'] = item['Equipamento']
        } else {
          item['Equipamento'] = 'SEM EQUIPAMENTO'
        }
        if (item['EquipamentoModelo']) {
          item['EquipamentoModelo'] = item['EquipamentoModelo']
        } else {
          item['EquipamentoModelo'] = 'SEM MODELO'
        }
        if (item['EquipamentoTipo']) {
          item['EquipamentoTipo'] = item['EquipamentoTipo']
        } else {
          item['EquipamentoTipo'] = 'SEM TIPO'
        }
        if (item['Turma']) {
          item['Turma'] = item['Turma']
        } else {
          item['Turma'] = 'SEM TURMA'
        }
        if (item['Velocidade']) {
          item['Velocidade'] = item['Velocidade']
        } else {
          item['Velocidade'] = '-'
        }
        if (item['VelocidadeMax']) {
          item['VelocidadeMax'] = item['VelocidadeMax']
        } else {
          item['VelocidadeMax'] = '-'
        }
        if (item['Latitude']) {
          item['Latitude'] = item['Latitude']
        } else {
          item['Latitude'] = '-'
        }
        if (item['Longitude']) {
          item['Longitude'] = item['Longitude']
        } else {
          item['Longitude'] = '-'
        }
        if (item['Rastreamento']) {
          item['Rastreamento'] = item['Rastreamento']
        } else {
          item['Rastreamento'] = 'SEM RASTREAMENTO'
        }
      })

      setData(result)
      setDataFull(result)
    } else {
      setLoading(false)
      openNotificationWithIcon('error', 'Nenhum dado encontrado')
    }
  }

  const GetInfraction = async infraction => {
    setInfraction(infraction)
  }

  //#region  Filters

  useEffect(() => {
    let result = dataFull

    result = compareFilterEquipament(result, equipmentId)
    result = compareFilterEquipamentType(result, equipmentTypeId)
    result = compareFilterEquipamentModel(result, equipmentModelId)
    result = compareFilterShift(result, shiftID)
    result = compareEquipmentTypeTrack(result, equipmenTypeTrackId)
    result = compareFilterEquipamentClassification(
      result,
      equipmentClassificationId
    )
    result = compareAreaSecurity(result, areaSecurityId)
    // result = compareSector(result, sectorId)

    setData(result)
    setLoading(false)
  }, [
    equipmentId,
    equipmenTypeTrackId,
    equipmentClassificationId,
    equipmentTypeId,
    equipmentModelId,
    shiftID,
    areaSecurityId,
    // sectorId,
  ])

  //todo - alterar a procedure e tratar os dados
  useEffect(() => {
    console.log(sectorId, 'sectorId')
    let result = dataFull
  }, [sectorId])

  // function compareSector(data, sectorId) {
  //   let result = []

  //   result = data.filter(item => {
  //     return item.Equipamento === sectorId || sectorId === -1
  //   })
  //   UpdateDataProcess(result)
  //   return result
  // }

  function compareFilterEquipament(data, equipmentId) {
    let result = []

    result = data.filter(item => {
      return item.Equipamento === equipmentId || equipmentId === -1
    })
    UpdateDataProcess(result)
    return result
  }

  function compareFilterEquipamentType(data, equipmentTypeId) {
    let result = []

    result = data.filter(item => {
      return item.EquipamentoTipo === equipmentTypeId || equipmentTypeId === -1
    })
    UpdateDataProcess(result)
    return result
  }

  function compareFilterEquipamentModel(data, equipmentModelId) {
    let result = []

    result = data.filter(item => {
      return (
        item.EquipamentoModelo === equipmentModelId || equipmentModelId === -1
      )
    })
    UpdateDataProcess(result)
    return result
  }

  function compareFilterEquipamentClassification(
    data,
    equipmentClassificationId
  ) {
    let result = []

    result = data.filter(item => {
      return (
        item.EquipamentoClassificacao === equipmentClassificationId ||
        equipmentClassificationId === -1
      )
    })
    UpdateDataProcess(result)
    return result
  }

  function compareFilterShift(data, shiftID) {
    let result = []

    result = data.filter(item => {
      return item.Turno === shiftID || shiftID === -1
    })
    UpdateDataProcess(result)
    return result
  }

  function compareEquipmentTypeTrack(data, equipmenTypeTrackId) {
    let result = []

    result = data.filter(item => {
      return (
        item.Rastreamento === equipmenTypeTrackId || equipmenTypeTrackId === -1
      )
    })
    UpdateDataProcess(result)
    return result
  }

  function compareAreaSecurity(data, areaSecurityId) {
    let result = []

    result = data.filter(item => {
      return item.Area === areaSecurityId || areaSecurityId === -1
    })
    UpdateDataProcess(result)
    return result
  }

  useEffect(() => {
    if (executeGet === true) {
      FirstGetData()
    }
  }, [executeGet])

  return (
    <ReportContext.Provider
      value={{
        data,
        setData,
        dateStart,
        dataEquipament,
        setDataEquipament,
        dataEquipamentArea,
        setDataEquipamentArea,
        setDateStart,
        dataFull,
        setDataFull,
        dateEnd,
        setDateEnd,
        visibleFilters,
        SetVisibleFilters,
        sectorId,
        setSectorId,
        equipmentClassificationId,
        setEquipmentClassificationId,
        executeGet,
        setExecuteGet,
        dataProcess,
        totalAll,
        progressPercent,
        resetConst,
        repeatExec,
        totalPageCal,
        currentPage,
        FirstGetData,
        // GetData,
        UpdateRepeatExec,
        UpdateData,
        UpdateExecuteGet,
        UpdateAutoExec,
        autoExec,
        showPrint,
        setShownPrint,
        showExcel,
        setShownExcel,
        setProgressPercent,
        setDataProcess,
        tabValue,
        setTabValue,
        shiftID,
        setshiftID,
        equipmenTypeTrackId,
        setEquipmenTypeTrackId,
        equipmentId,
        setEquipmentId,
        equipmentModelId,
        setEquipmentModelId,
        equipmentTypeId,
        setEquipmentTypeId,
        setLoading,
        loading,
        infraction,
        setInfraction,
        GetInfraction,
        areaSecurityId,
        setAreaSecurityId,
        dataObject,
        setDataObject,
        // dateInfraction,
        // setDateInfraction,
        // operatorInfraction,
        // setOperatorInfraction,
        // speedInfraction,
        // setSpeedInfraction,
        // maxSpeedInfraction,
        // setMaxSpeedInfraction,
        // minSpeedInfraction,
        // setMinSpeedInfraction,
        // areaInfraction,
        // setAreaInfraction,
        // climateInfraction,
        // setClimateInfraction,
        // latitudeInfraction,
        // setLatitudeInfraction,
        // longitudeInfraction,
        // setLongitudeInfraction,
      }}
    >
      {children}
    </ReportContext.Provider>
  )
}
// #region

// #region export do Provider
export default ReportProvider
// #region
