export default {
  namespace: 'socket',
  state: {
    connected: false,
    equipmentsRealtime: [],
    kafkaPing: {
      pingMs: -1,
      timeStampUnixTime: -1,
    },
  },
  effects: {},
  reducers: {
    setConnected(state, { payload }) {
      return { ...state, connected: payload }
    },
    setEquipmentsRealtime(state, { payload }) {
      // return { ...state, equipmentsRealtime: payload.filter(item => item.EquipamentoID === 12358) };

      return { ...state, equipmentsRealtime: payload }
    },
    setKafkaPing(state, { payload }) {
      return { ...state, kafkaPing: payload }
    },

    setEquipmentsLoadTerminalIndices(state, { payload }) {
      return { ...state, loadTerminalIndices: payload }
    },

    setEquipmentsLoadTerminalStates(state, { payload }) {
      return { ...state, loadTerminalStates: payload }
    },

  },
}
