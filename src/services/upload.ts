import {handleApiError} from '../utils/handle-api-error';
import axiosInstance from './instance';

type UploadResponse = {
  url: string;
};
const uploadMedia = async (body: FormData): Promise<UploadResponse> => {
  try {
    const headers = {
      'Content-Type': 'multipart/form-data',
    };
    const response = await axiosInstance.post('/user/upload', body, {
      headers,
    });
    return response.data;
  } catch (error) {
    console.log(error);
    return handleApiError(error);
  }
};

export {uploadMedia};
