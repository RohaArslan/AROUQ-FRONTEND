import {handleApiError} from '../../utils/handle-api-error';
import request from '../../utils/request';
import axiosInstance from '../instance';

interface ResetPasswordProps {}

// Reset Password API
async function ResetPassword(
  data: {newPassword: string; confirmPassword: string; email: string},
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<ResetPasswordProps> {
  try {
    const response = await request<ResetPasswordProps>(
      async () => await axiosInstance.post('/auth/reset-password', data),
    );
    return response.data;
  } catch (error: any) {
    return handleApiError(error);
  }
}

export default ResetPassword;
