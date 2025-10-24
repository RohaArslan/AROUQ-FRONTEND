import {Donor} from '../../redux/slice/donorSlice';
import {store} from '../../redux/store';
import {handleApiError} from '../../utils/handle-api-error';
import axiosInstance from '../instance';

const getDonors = async (): Promise<Donor[]> => {
  try {
    const response = await axiosInstance.get(
      `/donor/${store.getState().user.user._id}`,
    );
    return response.data.data;
  } catch (error) {
    return handleApiError(error);
  }
};

export {getDonors};
