import axios from 'axios'


axios.defaults.headers['Content-Type'] = 'application/json;charset=utf-8'

const service = axios.create({
  baseURL: window.APP_CONFIG.BASE_API,
  timeout: 10000
})

export default service
