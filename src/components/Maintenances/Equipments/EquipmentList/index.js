/* eslint-disable no-nested-ternary */
import React, { memo, useEffect, useState } from 'react';
import { Badge, Input, List, message, Spin } from 'antd';
import InfiniteScroll from 'react-infinite-scroller';
import { formatMessage } from 'umi';
import { useSelector, useDispatch } from 'dva';
import modelMessages from '@/pages/Operation/components/ModalMessageEquipment/models/modal-message-equipment';
import ModalMessagesByEquipment from '@/components/Maintenances/Equipments/ModalMessagesByEquipment';
import { listEquipmentMessagesUnread } from './services/api';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
// import modelEquipments from './models/modal-message-equipment';
// import modelTimeline from './components/ModalTimeline/models/modal-timeeline-model';
import styles from './index.less';
// import ModalTimeline from './components/ModalTimeline';

const { Search } = Input;

function EquipmentList() {
  const [data, setData] = useState([]);
  const [value, setValue] = useState('');
  const [filterData, setFilterData] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [equipmentID, setEquipmentID] = useState('');
  const [visible, setVisible] = useState(false);
  const dispatch = useDispatch();

  const typeModal = useSelector(state => state[modelMessages.namespace].typeModal);

  async function showChildrenDrawer(id, prefixo, numero) {
    setEquipmentID(id);
    setVisible(!visible);
    // await dispatch(equipmentIdentifier(prefixo, numero));
    // switch (typeModal[0]) {
    //   case 'TIMELINE':
    //     await dispatch(openTimeline(id));
    //     break;
    //   default:
    //     await dispatch(openMessages(id));
    //     onClose();
    // }
    // return null;
  }

  function onClose() {
    dispatch(closeEquipment());
  }

  function sortArray(a, b) {
    const EquipmentA = a.title;
    const EquipmentB = b.title;

    let comparison = 0;
    if (EquipmentA < EquipmentB) {
      comparison = 1;
    } else if (EquipmentA > EquipmentB) {
      comparison = -1;
    }
    return comparison * -1;
  }

  function filterList(e) {
    setValue(e.target.value);
    const updatedList = data.filter(
      item => item.title.toLowerCase().search(e.target.value.toLowerCase()) !== -1,
    );
    setFilterData(updatedList);
  }

  function filterByButton() {
    const updatedList = data.filter(
      item => item.title.toLowerCase().search(value.toLowerCase()) !== -1,
    );
    setFilterData(updatedList);
  }

  async function loadData() {
    setLoading(true);
    const result = await listEquipmentMessagesUnread();

    if (result && result.length > 0) {
      const formatedData = result.map(item => ({
        ...item,
        title: `${item.TagPrefixo} ${item.TagNumero}`,
      }));
      await setFilterData(formatedData.sort(sortArray));
      await setData(formatedData.sort(sortArray));
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [typeModal]);

  function handleInfiniteOnLoad() {
    setLoading(true);

    if (data.length > 14) {
      message.warning('Não há Equipamentos');
      setHasMore(false);
      setLoading(false);
    }
  }

  return (
    <div>
      <Search
        placeholder={formatMessage({ id: 'message.input.placeholder.filter' })}
        type="text"
        value={value}
        onChange={filterList}
        enterButton
        onSearch={filterByButton}
      />
      <InfiniteScroll
        initialLoad={false}
        loadMore={handleInfiniteOnLoad}
        hasMore={!loading && hasMore}
        useWindow={false}
      >
        <List
          className={styles.element}
          dataSource={filterData}
          renderItem={item => (
            <List.Item
              className={styles.equipment}
              onClick={() => {
                showChildrenDrawer(item.EquipamentoID, item.TagPrefixo, item.TagNumero);
              }}
              key={item.EquipamentoID}
            >
              <List.Item.Meta
                avatar={
                  <img
                    alt="equipamento"
                    src={`/images/equipment-${item.TagPrefixo}-enabled-3d.png`}
                    onError="/images/equipment-CM-enabled-3d.png"
                    width="60"
                    height="35"
                  />
                }
                title={<p>{`${item.title}`}</p>}
                description={item.Operador}
              />

              <Badge style={{ marginRight: 20 }} count={item.Count}></Badge>
            </List.Item>
          )}
        >
          {loading && hasMore && (
            <div className={styles.spinContainer}>
              <Spin size="large" />
            </div>
          )}
        </List>
      </InfiniteScroll>
      <ModalMessagesByEquipment visible={visible} idEquip={equipmentID} />
    </div>
  );
}

export default memo(EquipmentList);

export function openEquipment(childrenType) {
  return {
    //   type: `${modelEquipments.namespace}/openModal`,
    payload: childrenType,
  };
}

export function closeEquipment() {
  return {
    //   type: `${modelEquipments.namespace}/closeModal`,
  };
}

export function openMessages(id) {
  return {
    //  type: `${modelMessages.namespace}/openModal`,
    payload: id,
  };
}

export function openTimeline(id) {
  return {
    //  type: `${modelTimeline.namespace}/openModal`,
    payload: id,
  };
}

export function equipmentIdentifier(prefixo, numero) {
  return {
    //  type: `${modelEquipments.namespace}/AttachIdentifier`,
    payload: { prefixo, numero },
  };
}
