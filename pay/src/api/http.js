import axios from 'axios';

const instance = axios.create({
  baseURL: import.meta.env.VITE_PAY_API_BASE || '/pay-api',
  timeout: 30000,
});

instance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const payload = error.response?.data;
    const message =
      payload?.message ||
      payload?.exception?.type ||
      error.message ||
      'Request failed';
    const err = new Error(
      typeof message === 'string' ? message : JSON.stringify(message),
    );
    err.status = error.response?.status;
    err.payload = payload;
    return Promise.reject(err);
  },
);

export default instance;