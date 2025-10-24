// import {setTokens} from '../../redux/slice/authSlice';
// import {store} from '../../redux/store';
import {User} from '../../types/user';
import request from '../../utils/request';
import {handleApiError} from '../../utils/handle-api-error';
import axiosInstance from '../instance';

interface Token {
  token: string;
  expires: string;
}

interface RegisterResponse {
  accessToken: Token;
  user: User;
}

const register = async (data: {
  name: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  email: string;
  bloodGroup: string;
  bloodDisease: string[];
  dateOfBirth: string;
  height: number;
  weight: number;
  bloodReports: string[];
}): Promise<RegisterResponse> => {
  try {
    const response = await request<RegisterResponse>(
      async () =>
        await axiosInstance.post<RegisterResponse>('/auth/signup', data),
    );

    // store.dispatch(
    //   setTokens({
    //     accessToken: response.data.accessToken.token,
    //   }),
    // );
    // storestoreTokensInCookies(response.data.tokens);
    return response.data;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return handleApiError(error);
  }
};

export default register;
