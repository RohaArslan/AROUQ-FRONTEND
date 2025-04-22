// import {deleteCookie, getCookie} from 'cookies-next';

import {deleteTokens, setTokens} from '../../redux/slice/authSlice';
import {store} from '../../redux/store';
import {handleApiError} from '../../utils/handle-api-error';
import {replace} from '../../navigations/MainNavigator';

function clearCookies() {
  //   deleteCookie('access-token', {cookies});
  //   deleteCookie('refresh-token', {cookies});
  //   deleteCookie('organization', {cookies});
  store.dispatch(deleteTokens());
}

async function logout(): Promise<any> {
  try {
    store.dispatch(setTokens({accessToken: ''}));
    replace('SignInScreen');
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
