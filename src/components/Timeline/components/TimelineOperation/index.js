/* eslint-disable no-shadow */
/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable @typescript-eslint/no-unused-vars */
// #region import do react, antd, dva e umi
import { memo, useEffect, useState, useContext } from 'react'
import {
  Spin,
  List,
  message,
  Timeline,
  Tabs,
  Modal,
  DatePicker,
  Button,
} from 'antd'
import { formatMessage } from 'umi'
import InfiniteScroll from 'react-infinite-scroller'
import moment from 'moment'
import _ from 'lodash'
// #endregion

// #region import components
import TimelineComponent from '@/components/Timeline/components/TimelineOperation/components/TimelineComponent'
// #endregion

// #region import do ContextApi
import { OperationContext } from '@/components/Timeline/components/TimelineOperation/contexts/OperationContext'
// #endregion

// #region imports apis
import { listTimelineOperations } from './services/api'
// #endregion

// #region imports styles
import styles from './index.less'
// #endregion

// #region  component
function TimelineOperation({ idEquip }) {
  // #region ContextApi
  const appcontext = useContext(OperationContext)
  // #endregion

  // #region consts
  const { TabPane } = Tabs
  const { RangePicker } = DatePicker
  const [loadingButton, setLoadingButton] = useState(false)
  const [data, setData] = useState([])
  const [hasMore, setHasMore] = useState(true)
  const [loading, setLoading] = useState(false)
  const [filterActive, setFilterActive] = useState(false)
  const [page, setPage] = useState(1)
  const [allOperations, setAllOperations] = useState([])
  const [last15, setLast15] = useState([])
  const [page15, setPage15] = useState(1)
  const [last30, setLast30] = useState([])
  const [page30, setPage30] = useState(1)
  const [betweenDates, setBetweenDates] = useState([])
  const [pageBetweenDates, setPageBetweenDates] = useState(1)
  const [filterDatesModal, setFilterDatesModal] = useState(false)
  const [totalAllOccurrences, setTotalAllOccurrences] = useState('')
  const [totalLast15, setTotalLast15] = useState('')
  const [totalLast30, setTotalLast30] = useState('')
  const [totalBetweenDates, setTotalBetweenDates] = useState('')
  const [tabActiveKey, SetTabActiveKey] = useState('')
  const [tag, setTag] = useState('')

  const operations = (
    <Button onClick={showModal}>
      {formatMessage({ id: 'timeline.tabs.other' })}
    </Button>
  )
  // #endregion

  // #region use effects
  useEffect(() => {
    if (appcontext.visibleModalAddOperation === false && idEquip !== null) {
      setTimeout(() => {
        loadOperations()
      }, 1000)
    }
  }, [appcontext.visibleModalAddOperation])

  useEffect(() => {
    if (appcontext.visibleModalUpdateOperation === false && idEquip !== null) {
      setTimeout(() => {
        loadOperations()
      }, 1000)
    }
  }, [appcontext.visibleModalUpdateOperation])

  useEffect(() => {
    if (!_.isArray(data)) {
      loadOperations()
    }
  }, [idEquip])
  // #endregion

  // #region functions
  async function openModalAddOperation() {
    setLoadingButton(true)
    await appcontext.updateVisibleModalAddOperation(idEquip)
    setLoadingButton(false)
  }

  async function openModalUpdateOperation(params) {
    await appcontext.updateVisibleModalUpdateOperation(params)
  }

  function showModal() {
    setFilterDatesModal(true)
  }

  function onChangeTab(activeKey) {
    SetTabActiveKey(activeKey)
  }

  function handleOk() {
    async function loadFilteredDates(idEquip) {
      const filteredBetweenDates = await listTimelineOperations({
        page,
        perPage: 10,
        EquipamentoID: idEquip,
        startDate: appcontext.filter[0],
        endDate: appcontext.filter[1],
      })
      await setBetweenDates(filteredBetweenDates.data)
      await setTotalBetweenDates(filteredBetweenDates.total)
    }

    if (appcontext.filter) {
      loadFilteredDates(idEquip)
    }
    setFilterActive(true)

    setFilterDatesModal(false)
  }

  function handleCancel() {
    setFilterDatesModal(false)
  }

  function onChangeFilter(dates, dateStrings) {
    appcontext.updateFilter(dateStrings)
  }

  async function handleLoadAllOperations() {
    if (allOperations.length >= totalAllOccurrences) {
      message.warning(`${formatMessage({ id: 'operation.loadMessage' })}`)
      setHasMore(false)
      return
    }

    const newPage = page + 1
    let newRequest = []

    const response = await listTimelineOperations({
      page: newPage,
      perPage: 10,
      EquipamentoID: idEquip,
    })
    setPage(newPage)

    newRequest = allOperations.concat(response.data)

    await setAllOperations(newRequest)
  }

  async function handleLoadLast15() {
    const currentDate = moment().format('YYYY-MM-DD HH:mm:ss')

    if (last15.length >= totalLast15) {
      message.warning(`${formatMessage({ id: 'operation.loadMessage' })}`)
      setHasMore(false)
      return
    }
    const newPage = page15 + 1
    let newRequest = []

    const response = await listTimelineOperations({
      page: newPage,
      perPage: 10,
      EquipamentoID: idEquip,
      startDate: moment()
        .subtract(15, 'days')
        .format('YYYY-MM-DD HH:mm:ss'),
      endDate: currentDate,
    })
    setPage15(newPage)

    newRequest = last15.concat(response.data)

    await setLast15(newRequest)
  }

  async function handleLoadLast30() {
    const currentDate = moment().format('YYYY-MM-DD HH:mm:ss')

    if (last30.length >= totalLast30) {
      message.warning(`${formatMessage({ id: 'operation.loadMessage' })}`)

      setHasMore(false)
      return
    }
    const page30 = page + 1
    let newRequest = []

    const response = await listTimelineOperations({
      page: newPage,
      perPage: 10,
      EquipamentoID: idEquip,
      startDate: moment()
        .subtract(30, 'days')
        .format('YYYY-MM-DD HH:mm:ss'),
      endDate: currentDate,
    })
    setPage30(newPage)

    newRequest = last30.concat(response.data)

    await setLast30(newRequest)
  }

  async function handleLoadBetweenDates() {
    if (betweenDates.length >= totalBetweenDates) {
      message.warning(`${formatMessage({ id: 'operation.loadMessage' })}`)

      setHasMore(false)
      return
    }
    const newPage = pageBetweenDates + 1
    let newRequest = []

    const response = await listTimelineOperations({
      page: newPage,
      perPage: 10,
      EquipamentoID: idEquip,
    })
    setPageBetweenDates(newPage)

    newRequest = betweenDates.concat(response.data)

    await setBetweenDates(newRequest)
  }

  async function loadOperations() {
    setLoading(true)
    const currentDate = moment().format('YYYY-MM-DD HH:mm:ss')

    const filteredByAll = await listTimelineOperations({
      page,
      perPage: 10,
      EquipamentoID: idEquip,
    })

    await setAllOperations(filteredByAll.data)
    await setTotalAllOccurrences(filteredByAll.total)

    if (_.isArray(filteredByAll.data)) {
      const newTag = `${_.get(filteredByAll.data[0], 'TagPrefixo')}-${_.get(
        filteredByAll.data[0],
        'TagNumero'
      )}`

      setTag(newTag)
    }

    const filteredByLast15 = await listTimelineOperations({
      page,
      perPage: 10,
      EquipamentoID: idEquip,
      startDate: moment()
        .subtract(15, 'days')
        .format('YYYY-MM-DD HH:mm:ss'),
      endDate: currentDate,
    })

    await setLast15(filteredByLast15.data)
    await setTotalLast15(filteredByLast15.total)

    const filteredByLast30 = await listTimelineOperations({
      page,
      perPage: 10,
      EquipamentoID: idEquip,
      startDate: moment()
        .subtract(30, 'days')
        .format('YYYY-MM-DD HH:mm:ss'),
      endDate: currentDate,
    })

    await setLast30(filteredByAll.data)
    await setTotalLast30(filteredByAll.total)

    setLoading(false)
  }

  if (loading === true) return <Spin />
  return (
    <>
      <div className={styles.element} style={{ overflowY: 'scroll' }}>
        <p>{tag}</p>
        <Tabs
          defaultActiveKey="1"
          tabBarExtraContent={operations}
          onChange={onChangeTab}
        >
          <TabPane tab={formatMessage({ id: 'timeline.tabs.all' })} key="1">
            <div className={styles.demoInfiniteContainer}>
              <InfiniteScroll
                initialLoad={false}
                pageStart={0}
                loadMore={handleLoadAllOperations}
                hasMore={!loading && hasMore}
                useWindow={false}
              >
                <Timeline style={{ padding: 10 }} mode="left">
                  <List
                    dataSource={allOperations}
                    renderItem={(item, index) => (
                      <TimelineComponent index={index} data={item} />
                    )}
                  >
                    {loading && hasMore && (
                      <div className={styles.demoloadingcontainer}>
                        <Spin />
                      </div>
                    )}
                  </List>
                </Timeline>
              </InfiniteScroll>
            </div>
          </TabPane>
          <TabPane tab={formatMessage({ id: 'timeline.tabs.15days' })} key="3">
            <div className={styles.demoInfiniteContainer}>
              <InfiniteScroll
                initialLoad={false}
                pageStart={0}
                loadMore={handleLoadLast15}
                hasMore={!loading && hasMore}
                useWindow={false}
              >
                <Timeline style={{ padding: 10 }} mode="left">
                  <List
                    dataSource={last15}
                    renderItem={(item, index) => (
                      <TimelineComponent index={index} data={item} />
                    )}
                  >
                    {loading && hasMore && (
                      <div className={styles.demoloadingcontainer}>
                        <Spin />
                      </div>
                    )}
                  </List>
                </Timeline>
              </InfiniteScroll>
            </div>
          </TabPane>
          <TabPane tab={formatMessage({ id: 'timeline.tabs.30days' })} key="4">
            <div className={styles.demoInfiniteContainer}>
              <InfiniteScroll
                initialLoad={false}
                pageStart={0}
                loadMore={handleLoadLast30}
                hasMore={!loading && hasMore}
                useWindow={false}
              >
                <Timeline style={{ padding: 10 }} mode="left">
                  <List
                    dataSource={last30}
                    renderItem={(item, index) => (
                      <TimelineComponent index={index} data={item} />
                    )}
                  >
                    {loading && hasMore && (
                      <div className={styles.demoloadingcontainer}>
                        <Spin />
                      </div>
                    )}
                  </List>
                </Timeline>
              </InfiniteScroll>
            </div>
          </TabPane>
          {filterActive &&
          appcontext.filter[0] !== '' &&
          appcontext.filter[1] !== '' ? (
            <TabPane
              tab={`${moment(appcontext.filter[0]).format(
                'YYYY-MM-DD'
              )} à ${moment(appcontext.filter[1]).format('YYYY-MM-DD')}`}
              key="5"
            >
              <div className={styles.demoInfiniteContainer}>
                <InfiniteScroll
                  initialLoad={false}
                  pageStart={0}
                  loadMore={handleLoadBetweenDates}
                  hasMore={!loading && hasMore}
                  useWindow={false}
                >
                  <Timeline style={{ padding: 10 }} mode="left">
                    <List
                      dataSource={betweenDates}
                      renderItem={(item, index) => (
                        <TimelineComponent index={index} data={item} />
                      )}
                    >
                      {loading && hasMore && (
                        <div className={styles.demoloadingcontainer}>
                          <Spin />
                        </div>
                      )}
                    </List>
                  </Timeline>
                </InfiniteScroll>
              </div>
            </TabPane>
          ) : null}
        </Tabs>
      </div>
      <Modal
        style={{ display: 'flex', justifyContent: 'center' }}
        title={formatMessage({ id: 'timeline.title.filterDates' })}
        open={filterDatesModal}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <RangePicker
          ranges={{
            Hoje: [moment(), moment()],
            'Este mês': [moment().startOf('month'), moment().endOf('month')],
          }}
          showTime
          format="YYYY/MM/DD HH:mm:ss"
          onChange={onChangeFilter}
        />
      </Modal>
    </>
  )
}
// #endregion

// #region export component
export default memo(TimelineOperation)
// #endregion
