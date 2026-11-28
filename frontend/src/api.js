// So we dont need to keep sending tokens
import axios from "axios"
const api = axios.create({ baseURL: "/api"});

// https://axios.rest/pages/advanced/interceptors
// Request Interceptor
api.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = "Token " + token;
  }
  return config;
});

// Response Interceptor
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("userId");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
)

export default api;