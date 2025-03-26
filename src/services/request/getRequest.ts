import {BloodRequest} from '../../types/request';
import {handleApiError} from '../../utils/handle-api-error';
import axiosInstance from '../instance';

const getRequests = async (): Promise<BloodRequest[]> => {
  try {
    const response = await axiosInstance.get('/requests');
    return response.data.data;
  } catch (error) {
    return handleApiError(error);
  }
};

export {getRequests};
