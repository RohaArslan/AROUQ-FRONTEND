import {store} from '../../redux/store';
import {Notification} from '../../types/notification';
import {handleApiError} from '../../utils/handle-api-error';
import axiosInstance from '../instance';

const getMarkAsReadNotifications = async (): Promise<Notification[]> => {
  try {
    const response = await axiosInstance.patch(
      `/notification/${store.getState().user.user._id}`,
    );
    return response.data.data;
  } catch (error) {
    return handleApiError(error);
  }
};

export {getMarkAsReadNotifications};
