import { listImages } from '@/services/image';

const UserModel = {
  namespace: 'image',
  state: {
    data: [],
  },
  effects: {
    *fetch(_, { call, put }) {
      const response = yield call(listImages);
      yield put({
        type: 'save',
        payload: response,
      });
    },
  },
  reducers: {
    save(state, action) {
      return { ...state, data: action.payload || [] };
    },
  },
};
export default UserModel;
