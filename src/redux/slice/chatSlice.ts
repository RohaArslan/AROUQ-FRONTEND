import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {Conversation, Message} from '../../types/message';

export interface ChatState {
  conversation: Conversation | undefined;
  messages: Message[] | undefined;
  allConversation: Conversation[];
}

const initialState: ChatState = {
  conversation: {
    _id: '',
    participants: [],
    messages: [],
    lastMessage: {
      id: '',
      messageType: 'text',
      conversationId: '',
      sender: {
        _id: '',
        firstName: '',
        lastName: '',
        email: '',
        isEmailVerified: false,
        image: '',
      },
      recipient: {
        _id: '',
        firstName: '',
        lastName: '',
        email: '',
        isEmailVerified: false,
        image: '',
      },
      content: 'text',
      timestamp: '',
      read: false,
    },
    lastMessageTimestamp: '',
  },
  messages: [],
  allConversation: [],
};

export const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setChat: (state, action: PayloadAction<Conversation>) => {
      state.conversation = action.payload;
    },
    setMessages: (state, action: PayloadAction<Message[]>) => {
      state.messages = action.payload;
    },
    setMessage: (state, action: PayloadAction<Message>) => {
      state.messages = [action.payload, ...(state.messages || [])];
    },
    setAllChats: (state, action: PayloadAction<Conversation[]>) => {
      state.allConversation = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const {setChat, setMessages, setMessage, setAllChats} =
  chatSlice.actions;
export default chatSlice.reducer;
