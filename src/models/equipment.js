import { listEquipmentMessagesUnread } from '@/services/equipment';

const EquipmentModel = {
  namespace: 'equipment',
  state: {
    selectEquipamentMessages: null,
    dataEquipamentMessages: [],
    drawerEquipmentListVisible: false,
    drawerEquipmentListChilderVisible: false,
    loading: false,
  },

  effects: {
    *openDrawerEquipmentList(_, { call, put }) {
      yield put({ type: 'setDrawerEquipmentList', payload: true });
      yield put({ type: 'setLoading', payload: true });
    },
    *getDataEquipmentList(_, { call, put }) {
      const response = yield call(listEquipmentMessagesUnread);
      yield put({ type: 'saveEquipmentListMessageUnread', payload: response });
      yield put({ type: 'setLoading', payload: false });
    },
    *closeDrawerEquipmentList(_, { put }) {
      yield put({ type: 'saveEquipmentListMessageUnread', payload: [] });
      yield put({ type: 'setEquipment', payload: [] });
      yield put({ type: 'setDrawerEquipmentList', payload: false });
    },
    *openDrawerEquipmentListChilder({ payload }, { call, put }) {
      yield put({ type: 'setLoading', payload: true });
      yield put({ type: 'setEquipment', payload });
      yield put({ type: 'setDrawerEquipmentListChilder', payload: true });
      yield put({ type: 'setLoading', payload: false });
    },
    *closeDrawerEquipmentListChilder(_, { put }) {
      // yield put({ type: 'setEquipment', payload: [] });
      yield put({ type: 'setDrawerEquipmentListChilder', payload: false });
    },
  },

  reducers: {
    setDrawerEquipmentList(state, { payload }) {
      return {
        ...state,
        drawerEquipmentListVisible: payload,
      };
    },
    setDrawerEquipmentListChilder(state, { payload }) {
      return {
        ...state,
        drawerEquipmentListChilderVisible: payload,
      };
    },
    setEquipment(state, { payload }) {
      return {
        ...state,
        selectEquipamentMessages: payload,
      };
    },
    setLoading(state, { payload }) {
      return {
        ...state,
        loading: payload,
      };
    },
    saveEquipmentListMessageUnread(state, action) {
      return { ...state, dataEquipamentMessages: action.payload || [] };
    },
  },
};

export default EquipmentModel;
