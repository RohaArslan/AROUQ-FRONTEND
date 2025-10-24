import {Conversation, Message} from '../../types/message';
import {handleApiError} from '../../utils/handle-api-error';
import request from '../../utils/request';
import axiosInstance from '../instance';

const getChats = async (): Promise<Conversation[]> => {
  try {
    const response = await axiosInstance.get('/conversation');
    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};

type GetMessagesResponseType = {
  messages: Message[];
};

const getMessages = async (
  conversationId?: string,
): Promise<GetMessagesResponseType> => {
  try {
    const response = await request<GetMessagesResponseType>(
      async () =>
        await axiosInstance.get(`/conversation/${conversationId}/messages`),
    );
    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};

export {getChats, getMessages};
