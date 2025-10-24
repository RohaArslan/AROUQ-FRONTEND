import {User} from './user';

export type Conversation = {
  _id: string;
  participants: User[];
  messages: Message[];
  lastMessage: Message;
  lastMessageTimestamp: string;
};

export type Message = {
  id?: string;
  conversationId?: string | Conversation;
  sender: MessageUser | string;
  recipient?: MessageUser;
  content: string;
  timestamp?: string;
  read?: boolean;
  messageType: 'text' | 'image';
};

interface MessageUser {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  isEmailVerified: boolean;
  image: string;
}

export type MessageType = 'text' | 'image';
