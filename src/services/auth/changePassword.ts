import {handleApiError} from '../../utils/handle-api-error';
import request from '../../utils/request';
import axiosInstance from '../instance';

interface ChangePasswordProps {
  oldPassword: string;
  newPassword: string;
}

// Reset Password API
async function ChangePasswordService(
  data: ChangePasswordProps,
): // eslint-disable-next-line @typescript-eslint/no-explicit-any
Promise<ChangePasswordProps> {
  try {
    const response = await request<ChangePasswordProps>(
      async () => await axiosInstance.post('/auth/change-password', data),
    );
    return response.data;
  } catch (error: any) {
    return handleApiError(error);
  }
}

export default ChangePasswordService;
