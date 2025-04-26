import request from '../../utils/request';
import {handleApiError} from '../../utils/handle-api-error';
import axiosInstance from '../instance';

interface RequestResponse {
  _id: string;
  amount: number;
}

const editRequest = async (data: {
  _id: string;
  amount: number;
}): Promise<RequestResponse> => {
  try {
    const response = await request<RequestResponse>(
      async () =>
        await axiosInstance.put<RequestResponse>(`/requests/${data._id}`, {
          amount: data.amount,
        }),
    );

    return response.data;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return handleApiError(error);
  }
};

export default editRequest;
