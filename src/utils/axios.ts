import axios from "axios"

// 本地部分axios实例
const api = axios.create({
  baseURL: "http://localhost:3000", // 所有请求的基础 URL
  timeout: 10000, // 超时时间 10 秒
  headers: {
    "Content-Type": "application/json",
  },
})

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    // 可以在这里统一加 token
    const token = localStorage.getItem("token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    // 这里可以统一处理返回数据
    return response.data
  },
  (error) => {
    // 错误处理
    console.error("请求错误:", error)
    return Promise.reject(error)
  }
)

export default api
