const ModalMessagesByEquipmentModel = {
  namespace:
    'operation-components-modal-message-equipment-components-modal-messages-by-equipment-models-modal-messages-by-equipment-model',

  state: {
    visible: false,
    idEquip: null,
  },

  effects: {
    *openModal({ payload }, { put }) {
      yield put({ type: 'setVisible', payload: true });
      yield put({ type: 'setId', payload });
    },
    *closeModal(_, { put }) {
      yield put({ type: 'setVisible', payload: false });
      yield put({ type: 'setId', payload: null });
    },
  },

  reducers: {
    setVisible(state, { payload }) {
      return {
        ...state,
        visible: payload,
      };
    },
    setId(state, { payload }) {
      return {
        ...state,
        idEquip: payload,
      };
    },
  },
};

export default ModalMessagesByEquipmentModel;
