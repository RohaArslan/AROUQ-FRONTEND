import request from '../../utils/request';
import {handleApiError} from '../../utils/handle-api-error';
import axiosInstance from '../instance';

interface feedbackResponse {}

const feedback = async ({
  issueCategory,
  feedback,
}: {
  issueCategory: string;
  feedback: string;
}): Promise<feedbackResponse> => {
  try {
    const response = await request<feedbackResponse>(
      async () =>
        await axiosInstance.post<feedbackResponse>('/feedback', {
          issueCategory,
          feedback,
        }),
    );

    return response.data;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return handleApiError(error);
  }
};

export default feedback;
