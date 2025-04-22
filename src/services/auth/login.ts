import {User} from '../../types/user';
import request from '../../utils/request';
import {handleApiError} from '../../utils/handle-api-error';
import axiosInstance from '../instance';
import {store} from '../../redux/store';
import {setTokens} from '../../redux/slice/authSlice';
import {getFcmToken} from '../../utils/getFcmToken';

interface LoginResponse {
  accessToken: string;
  user: User;
  message: string;
}

const login = async (data: {
  phoneNumber: string;
  password: string;
}): Promise<LoginResponse> => {
  try {
    const token = await getFcmToken();
    const requestData = {
      ...data,
      fcmToken: token, // ✅ add FCM token to the payload
    };
    const response = await request<LoginResponse>(
      async () =>
        await axiosInstance.post<LoginResponse>('/auth/signin', requestData),
    );
    if (response.data.user.verified) {
      store.dispatch(
        setTokens({
          accessToken: response.data.accessToken,
        }),
      );
    }
    return response.data;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return handleApiError(error);
  }
};

export default login;
