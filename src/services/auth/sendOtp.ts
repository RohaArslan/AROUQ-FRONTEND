import {handleApiError} from '../../utils/handle-api-error';
import request from '../../utils/request';
import axiosInstance from '../instance';

interface SendOtpResponse {
  message: string;
}

const SendOtp = async (email: string): Promise<SendOtpResponse> => {
  try {
    const response = await request<SendOtpResponse>(
      async () =>
        await axiosInstance.post<SendOtpResponse>('/auth/send-otp', {
          email,
        }),
    );
    return response.data;
  } catch (error: any) {
    return handleApiError(error);
  }
};

export default SendOtp;
