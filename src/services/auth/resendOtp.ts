import {handleApiError} from '../../utils/handle-api-error';
import request from '../../utils/request';
import axiosInstance from '../instance';

interface ResendOtpResponse {
  message: string;
}

const ResendOtp = async ({
  email,
}: {
  email: string;
}): Promise<ResendOtpResponse> => {
  try {
    const response = await request<ResendOtpResponse>(
      async () =>
        await axiosInstance.post<ResendOtpResponse>('/auth/resend-otp', {
          email,
        }),
    );
    return response.data;
  } catch (error: any) {
    return handleApiError(error);
  }
};

export default ResendOtp;
