import axios, {AxiosInstance} from 'axios';
import {store} from '../redux/store';
import {RootState} from '../redux/store';
import {BASE_URL} from '../constants';

const createAxiosInstance = (): AxiosInstance => {
  const instance = axios.create({
    baseURL: `${BASE_URL}/api`,
  });
  instance.interceptors.request.use(
    config => {
      const state: RootState = store.getState();
      const token = state.auth.accessToken;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    error => {
      return Promise.reject(error);
    },
  );
  return instance;
};
const axiosInstance = createAxiosInstance();
export default axiosInstance;
