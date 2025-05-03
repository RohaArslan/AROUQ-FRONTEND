import {User} from '../../types/user';
import request from '../../utils/request';
import {handleApiError} from '../../utils/handle-api-error';
import axiosInstance from '../instance';
import {store} from '../../redux/store';
import {setUserData} from '../../redux/slice/userSlice';
import {ValueType} from 'react-native-dropdown-picker';

interface EditResponse {
  user: User;
}

const editProfile = async (data: {
  name: string;
  bloodDisease: ValueType[];
  height: number;
  weight: number;
}): Promise<EditResponse> => {
  try {
    console.log(store.getState().user.user);
    const response = await request<EditResponse>(
      async () =>
        await axiosInstance.put<EditResponse>(
          `/user/${store.getState().user.user._id}`,
          data,
        ),
    );

    store.dispatch(setUserData(response.data));

    return response.data;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return handleApiError(error);
  }
};

export default editProfile;
