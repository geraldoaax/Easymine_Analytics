const ModalOccurrenceModel = {
  namespace:
    'operation-components-modal-message-equipment-components-modal-timeline-components-modal-occurrence-models-modal-timeline-modal-occurrence-model',

  state: {
    visibleOccurrence: false,
    occurrence: null,
  },

  effects: {
    *openModal({ payload }, { put }) {
      yield put({ type: 'setVisibleOccurrence', payload: true });
      yield put({ type: 'setOccurrence', payload });
    },
    *closeModal(_, { put }) {
      yield put({ type: 'setVisibleOccurrence', payload: false });
    },
  },

  reducers: {
    setVisibleOccurrence(state, { payload }) {
      return {
        ...state,
        visibleOccurrence: payload,
      };
    },
    setOccurrence(state, { payload }) {
      return {
        ...state,
        occurrence: payload,
      };
    },
  },
};

export default ModalOccurrenceModel;
