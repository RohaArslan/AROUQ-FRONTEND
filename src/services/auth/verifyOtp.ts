import {handleApiError} from '../../utils/handle-api-error';
import request from '../../utils/request';
import axiosInstance from '../instance';

interface VerifyOtpResponse {
  message: string;
}

const VerifyOtp = async (data: {
  otp: string;
  email: string;
}): Promise<VerifyOtpResponse> => {
  try {
    const response = await request<VerifyOtpResponse>(
      async () =>
        await axiosInstance.post<VerifyOtpResponse>('/auth/verify-otp', data),
    );
    // storestoreTokensInCookies(response.data.tokens);
    return response.data;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return handleApiError(error);
  }
};

export default VerifyOtp;
