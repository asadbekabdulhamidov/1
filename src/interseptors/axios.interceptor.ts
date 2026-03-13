import api from '../services/api';

api.interceptors.request.use(
  (config) => {
    console.log('Request yuborildi:', config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    console.log('Response keldi:', response.data);
    return response;
  },
  (error) => {
    console.log('Xatolik:', error);
    return Promise.reject(error);
  }
);
