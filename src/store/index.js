import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    kb_name: '',
    top_k: 3,
    score_threshold: 2,
    return_direct: false,
    model: 'deepseek-r1:14b',
    is_mobile: false,
    dataLen: 0,
  },
  getters: {
  },
  mutations: {
    SET_KB_NAME(state, val) {
      state.kb_name = val;
    },
    SET_TOP_K(state, val) {
      state.top_k = val;
    },
    SET_SCORE_THRESHOLD(state, val) {
      state.score_threshold = val;
    },
    SET_RETURE_DIRECT(state, val) {
      state.return_direct = val;
    },
    SET_MODEL(state, val) {
      state.model = val;
    },
    SET_IS_MOBILE(state, val) {
      state.is_mobile = val;
    },
    SET_DATALEN(state, val) {
      state.dataLen = val;
    }
  },
  actions: {
  },
  modules: {
  }
})
