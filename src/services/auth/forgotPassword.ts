import {handleApiError} from '../../utils/handle-api-error';
import {request} from '../../utils/request';
import axiosInstance from '../instance';

interface FotgotPasswordResponse {}

async function forgotPassword(email: string): Promise<FotgotPasswordResponse> {
  try {
    const response = await request<FotgotPasswordResponse>(
      async () => await axiosInstance.post('/auth/forgot-password', {email}),
    );
    return response.data;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return handleApiError(error);
  }
}

export default forgotPassword;
