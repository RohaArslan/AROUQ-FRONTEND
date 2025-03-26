import request from '../../utils/request';
import {handleApiError} from '../../utils/handle-api-error';
import axiosInstance from '../instance';

interface RequestResponse {
  forSomeoneElse: boolean;
  name: string;
  bloodGroup: string;
  amount: number;
  dateTime: string; // Use string for easier handling with APIs
  hospitalName: string;
  reason: string;
}

const createRequest = async (data: {
  forSomeoneElse: boolean;
  name: string;
  bloodGroup: string;
  amount: number;
  dateTime: string; // Use string for easier handling with APIs
  hospitalName: string;
  reason: string;
}): Promise<RequestResponse> => {
  try {
    const response = await request<RequestResponse>(
      async () => await axiosInstance.post<RequestResponse>('/requests', data),
    );

    return response.data;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return handleApiError(error);
  }
};

export default createRequest;
