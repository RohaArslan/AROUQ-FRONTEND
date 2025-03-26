// import {deleteCookie, getCookie} from 'cookies-next';

import {deleteTokens} from '../../redux/slice/authSlice';
import {store} from '../../redux/store';
import {handleApiError} from '../../utils/handle-api-error';
import axiosInstance from '../instance';
import request from '../../utils/request';

interface LogoutResponse {}

function clearCookies() {
  //   deleteCookie('access-token', {cookies});
  //   deleteCookie('refresh-token', {cookies});
  //   deleteCookie('organization', {cookies});
  store.dispatch(deleteTokens());
}

async function logout(): Promise<LogoutResponse> {
  try {
    const accessToken = store.getState().auth.accessToken;
    const response = await request<LogoutResponse>(
      async () => await axiosInstance.post('/logout', {accessToken}),
    );
    clearCookies();
    return response.data;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log('404 error');
    // if 404, token doesn't exist
    if (error.response.data.code === 404) {
      clearCookies();
      return {};
    }

    return handleApiError(error);
  }
}

export default logout;
