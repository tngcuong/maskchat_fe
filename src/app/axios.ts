
import axios from 'axios';

const axiosIntance = axios.create({
  baseURL: 'https://localhost:44384/api/v1',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true
});


axiosIntance.interceptors.request.use(
  (config) => {
    const info = localStorage.getItem('persist:account');
    if (info) {
      const parsed = JSON.parse(info);
      const token = parsed.accountInfo?.replace(/"/g, '');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);


axiosIntance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('HTTP Error:', error);
    return Promise.reject(error);
  }
);

export default axiosIntance;
