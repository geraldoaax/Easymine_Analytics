// #region import do react, antd, dva e umi
import React, { memo, useEffect, useState, useContext } from 'react'
import { Badge, Input, List, message, Spin } from 'antd'
import { useSelector, useDispatch } from 'dva'
import { formatMessage } from 'umi'
import InfiniteScroll from 'react-infinite-scroller'
// #endregion

// #region import do Context-Provider
import { EquipmentListContext } from '@/components/Equipments/EquipmentList/contexts/EquipmentListContext'
// #endregion

// #region  styles
import ListItem from '@/components/Equipments/EquipmentList/components/ListItem'
import styles from './index.less'
import SelectEquipmentsType from '@/components/Equipments/SelectEquipmentsType'
import { getParameter } from '@/components/GlobalHeader/services/api'

const { Search } = Input
// #endregion

// #region import dos componentes locais
// #endregion

// #region component
function ListEquipments({ drawerType }) {
  // #region Dispatch
  const dispatch = useDispatch()
  // #endregion

  // #region  Form
  // #endregion

  // #region ContextApi
  const appcontext = useContext(EquipmentListContext)
  // #endregion

  // #region  const
  const dataEquipamentMessages = useSelector(
    state => state.equipment.dataEquipamentMessages
  )
  const drawerEquipmentListVisible = useSelector(
    state => state.equipment.drawerEquipmentListVisible
  )
  const [data, setData] = useState([])
  const [filterData, setFilterData] = useState('')
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(false)
  const [equipmentTypeId, setEquipmentTypeId] = useState(null)
  const [searchWord, setSearchWord] = useState('')
  const [orderByMessage, setOrderMessage] = useState(false)

  // #endregion

  // #region  functions
  async function loadData() {
    setLoading(true)    
    const result = dataEquipamentMessages

    if (result && result.length > 0) {
      const formatedData = result.map(item => ({
        ...item,
        title: `${item.TagPrefixo} ${item.TagNumero}`,
      }))
      console.log({ drawerType, orderByMessage: orderByMessage })
      if (drawerType === 'Message' && orderByMessage) {
        setFilterData(formatedData.sort(sortByMessageDate))
        setData(formatedData.sort(sortByMessageDate))
      } else {
        setFilterData(formatedData.sort(sortByTag))
        setData(formatedData.sort(sortByTag))
      }
    }
    setLoading(false)
  }

  function sortByMessageDate(a, b) {
    if ((!a.Count || a.Count === 0) && (!b.Count || b.Count === 0)) {
      return 0
    }
    if (!a.Count || a.Count === 0) {
      return 1
    }
    if (!b.Count || b.Count === 0) {
      return -1
    }

    const massageDateA = String(a.DataUltMsg)
    const massageDateB = String(b.DataUltMsg)

    let comparison = 0
    if (massageDateA < massageDateB) {
      comparison = 1
    } else if (massageDateA > massageDateB) {
      comparison = -1
    }
    return comparison
  }

  function sortByTag(a, b) {
    const EquipmentA = a.title
    const EquipmentB = b.title

    let comparison = 0
    if (EquipmentA < EquipmentB) {
      comparison = 1
    } else if (EquipmentA > EquipmentB) {
      comparison = -1
    }
    return comparison * -1
  }

  function ApplyFilter() {
    const updatedList = data.filter(
      item =>
        (searchWord === '' ||
          item.title.toLowerCase().search(searchWord.toLowerCase()) !== -1) &&
        (equipmentTypeId === null || item.EquipamentoTipoID === equipmentTypeId)
    )
    setFilterData(updatedList)
  }

  function filterByButton() {
    ApplyFilter()
  }

  function handleSearch(e) {
    setSearchWord(e.target.value)
  }
  function handleInfiniteOnLoad() {
    if (data.length > 14) {
      message.warning('Não há Equipamentos')
      setHasMore(false)
      setLoading(false)
    }
  }
  // #endregion

  // #region useEffect
  useEffect(() => {
    if (drawerEquipmentListVisible === true) {
      loadData()
    }
  }, [drawerEquipmentListVisible, orderByMessage])
  // #endregion

  async function loadParameter() {
    const response = await getParameter({ ParametroID: 117 })
    setOrderMessage(
      ['s', 'sim', 'true', 'yes', 'ativo', 'active'].includes(
        String(response).toLowerCase()
      )
    )
  }

  useEffect(() => {
    loadParameter()
  }, [])

  useEffect(() => {
    ApplyFilter()
  }, [searchWord, equipmentTypeId, data])

  return (
    <>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 10,
        }}
      >
        <SelectEquipmentsType
          onChange={value => {
            setEquipmentTypeId(value)
          }}
          value={equipmentTypeId}
        />
      </div>
      <Search
        placeholder={formatMessage({ id: 'message.input.placeholder.filter' })}
        type="text"
        value={searchWord}
        onChange={handleSearch}
        enterButton
        onSearch={filterByButton}
      />
      <List
        className={styles.element}
        dataSource={filterData}
        renderItem={item => <ListItem data={item} />}
      >
        {loading && (
          <div className={styles.spinContainer}>
            <Spin size="large" />
          </div>
        )}
      </List>
    </>
  )
}
// #endregion

// #region export component
export default memo(ListEquipments)
// #endregion
