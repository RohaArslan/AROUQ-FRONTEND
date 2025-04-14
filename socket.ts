import {Toast} from 'react-native-toast-notifications';
import {setAllChats, setMessage} from './src/redux/slice/chatSlice';
import {store} from './src/redux/store';
import {Conversation, Message, MessageType} from './src/types/message';
import io, {Socket} from 'socket.io-client';
import {SOCKET_URL} from './src/constants';

const baseURL = SOCKET_URL;

interface ReceiveConversation {
  message: Message;
  conversation: Conversation;
}

class WebSocketSingleton {
  socket: Socket | null;

  constructor() {
    this.socket = null;
  }

  init() {
    this.socket = io(baseURL, {
      query: {token: store.getState().auth.accessToken},
      reconnection: true,
    });

    this.socket.on('connect', () => {
      this.socket?.emit('join-conversation');
    });

    this.socket.on('error', this.handleError);
    this.socket.on('disconnect', () => {});
    this.socket.on('receive-message', this.handleReceivedMessage);
  }

  close() {
    if (this.socket) {
      console.log('Closing Connection');
      this.socket.close();
      this.socket = null;
    }
  }
  getSocket() {
    return this.socket;
  }
  handleCreateConversation = (data: {participants: string[]}) => {
    this.socket?.emit('create-conversation', data);
  };

  sendMessage(messageData: {
    conversationId: string;
    message: {
      content: string;
      messageType: MessageType;
      messageId: string;
      timestamp: string;
    };
  }) {
    this.socket?.emit('send-message', messageData);
  }

  handleReceivedMessage = (data: ReceiveConversation) => {
    if (data.conversation._id === store.getState().chat.conversation?._id) {
      store.dispatch(setMessage(data.message));
    }

    const upadtedConvo = store
      .getState()
      .chat.allConversation.map(item => {
        if (item._id === data.conversation._id) {
          return {
            ...item,
            lastMessage: data.message,
            lastMessageTimestamp: data.conversation.lastMessageTimestamp,
          };
        }
        return item;
      })
      .sort((a, b) =>
        a._id === data.conversation._id
          ? -1
          : new Date(b.lastMessageTimestamp).getTime() -
            new Date(a.lastMessageTimestamp).getTime(),
      );

    upadtedConvo && store.dispatch(setAllChats(upadtedConvo));
  };

  handleError = (data: string) => {
    Toast.show(data);
  };
}

const webSocketSingleton = new WebSocketSingleton();
export default webSocketSingleton;
