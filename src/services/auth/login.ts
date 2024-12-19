import {User} from '../../types/user';
import request from '../../utils/request';
import {handleApiError} from '../../utils/handle-api-error';
import axiosInstance from '../instance';
import {store} from '../../redux/store';
import {setTokens} from '../../redux/slice/authSlice';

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
    const response = await request<LoginResponse>(
      async () => await axiosInstance.post<LoginResponse>('/auth/signin', data),
    );

    console.log(response.data.accessToken);

    store.dispatch(
      setTokens({
        accessToken: response.data.accessToken,
      }),
    );
    return response.data;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return handleApiError(error);
  }
};

export default login;
