import {Donor} from '../../redux/slice/donorSlice';
import {store} from '../../redux/store';
import {handleApiError} from '../../utils/handle-api-error';
import axiosInstance from '../instance';

const getRecipient = async (): Promise<Donor[]> => {
  try {
    const response = await axiosInstance.get(
      `/donor/recipient/${store.getState().user.user._id}`,
    );
    return response.data.data;
  } catch (error) {
    return handleApiError(error);
  }
};

export {getRecipient};
