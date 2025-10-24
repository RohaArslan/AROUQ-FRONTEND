import {Toast} from 'react-native-toast-notifications';
import {setAllChats, setMessage} from './src/redux/slice/chatSlice';
import {store} from './src/redux/store';
import {Conversation, Message, MessageType} from './src/types/message';
import io, {Socket} from 'socket.io-client';
import {BloodRequest} from './src/types/request';
import {BASE_URL} from './src/constants';
import {appendRequests, setBloodRequests} from './src/redux/slice/requestSlice';
import {setSelectedBloodRequest} from './src/redux/slice/selectedRequestSlice';
import {User} from './src/types/user';
import {setUserData} from './src/redux/slice/userSlice';
import {replace} from './src/navigations/MainNavigator';
import {
  addDonor,
  Donor,
  acceptRequest,
  acceptDonor,
  clearAcceptedRequests,
  setDonor,
  deleteAllOtherDonors,
  deleteAllOtherRequest,
} from './src/redux/slice/donorSlice';
import {Notification} from './src/types/notification';
import {addNotification} from './src/redux/slice/notificationSlice';

const baseURL = BASE_URL;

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
    this.socket.on('request', this.handleNewRequest);
    this.socket.on('request-accepted', this.handleRequestAccept);
    this.socket.on('new-donor', this.handleNewDonor);
    this.socket.on('notification', this.handleNewNotification);
    this.socket.on('request-completed', this.handleRequestComplete);
    this.socket.on('request-completed-owner', this.handleOwnerRequestComplete);
    this.socket.on('request-donor-accepted', this.handleRequestDonorAccepted);
    this.socket.on(
      'donor-request-cancelled',
      this.handleReceiveDonorRequestCanceled,
    );
    this.socket.on('eligibility-updated', this.handleEligibilityUpdated);
    this.socket.on('remove-accepted-request', this.handleRemoveRequest);
    this.socket.on(
      'cancel-request-confirmation',
      this.handleCancelRequestConfirmation,
    );
    this.socket.on('request-cancelled', this.handleRequestCancelled);
    this.socket.on('request-cancelled-pending', this.handleRequestCancelled);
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
    console.log({messageData});
    this.socket?.emit('send-message', messageData);
  }

  acceptRequest(data: BloodRequest) {
    this.socket?.emit('accept-request', {
      data,
      userId: store.getState().user.user._id,
    });
  }

  handleReceiveDonorRequestCanceled = (id: string) => {
    store.dispatch(acceptRequest({userId: id, status: 'rejected'}));
    store.dispatch(setSelectedBloodRequest(null));
    replace('Home');
    Toast.show('Your Request was cancelled by recipient');
  };

  handleRequestDonorAccepted = ({
    id,
    request,
  }: {
    id: string;
    request: BloodRequest;
  }) => {
    store.dispatch(acceptRequest({userId: id, status: 'accepted'}));
    store.dispatch(deleteAllOtherRequest(id));
    store.dispatch(setSelectedBloodRequest(request));
    Toast.show('Recipient accepted your request. You can now chat with him');
  };

  handleAcceptDonorRequest = (
    data: {participants: string[]},
    reqId: string,
  ) => {
    store.dispatch(
      acceptDonor({userId: data.participants[0], status: 'accepted'}),
    );
    store.dispatch(deleteAllOtherDonors(data.participants[0]));
    this.socket?.emit('accept-donor-request', {data, id: reqId});
  };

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

  handleNewNotification = (data: Notification) => {
    store.dispatch(addNotification(data));
    console.log('new notification');
  };

  handleRequestAccept = ({
    conversationId,
  }: {
    data: BloodRequest;
    id: string;
    conversationId: string;
  }) => {
    Toast.show(`Request Accepted, You can now chat with the donor.`);

    if (conversationId) {
      this.socket?.emit('join-conversation', {conversationId});
    }
  };

  handleNewDonor = ({donor, requestId}: {donor: Donor; requestId: string}) => {
    store.dispatch(
      addDonor({
        _id: donor._id,
        donations: donor.donations,
        name: donor.name,
        bloodGroup: donor.bloodGroup,
        reqId: requestId,
        createdBy: donor.createdBy,
        userId: donor.userId,
        status: 'pending',
        health: donor.health,
      }),
    );
    Toast.show(`Your Request was accepted by ${donor.name}`);
  };

  handleCompleteRequest = (data: BloodRequest) => {
    this.socket?.emit('complete-request', {
      data,
      userId: store.getState().user.user._id,
    });
    store.dispatch(setSelectedBloodRequest(null));

    replace('Home');
  };

  handleCancelDonorRequest = (id: string) => {
    this.socket?.emit('cancel-donor-request', id);
  };

  handleRemoveRequest = (data: string) => {
    const allRequests = store.getState().bloodRequests.bloodRequest;
    const filteredRequests = allRequests.filter(req => req._id !== data);
    store.dispatch(setBloodRequests(filteredRequests));
  };

  handleNewRequest = (data: BloodRequest) => {
    store.dispatch(appendRequests(data));
  };

  handleRequestComplete = (data: User) => {
    store.dispatch(setUserData(data));
    store.dispatch(clearAcceptedRequests());

    Toast.show(
      'Your blood request is completed!. You can not donate blood for the next 40 days.',
    );
  };

  handleOwnerRequestComplete = (data: BloodRequest) => {
    const allRequests = store.getState().bloodRequests.bloodRequest;
    const updatedRequests = allRequests.map(req =>
      req._id === data._id ? data : req,
    );
    store.dispatch(setBloodRequests(updatedRequests));
    store.dispatch(setDonor([]));
    Toast.show('🎉 Blood request completed! Thank you for using Arouq.');
  };

  handleEligibilityUpdated = (data: {
    eligible: boolean;
    lastDonationDate: Date;
  }) => {
    const user = store.getState().user.user;
    store.dispatch(
      setUserData({
        ...user,
        eligible: data.eligible,
        lastDonationDate: data.lastDonationDate,
      }),
    );
    if (data.eligible) {
      Toast.show(
        'Your eligibility status has been updated! You are now eligible.',
      );
    }
  };

  handleCancelRequest = (data: BloodRequest) => {
    this.socket?.emit('cancel-request', data);
  };

  handleRequestCancelled = (data: string) => {
    store.dispatch(setSelectedBloodRequest(null));
    store.dispatch(clearAcceptedRequests());
    Toast.show(data);
    replace('Home');
  };

  handleCancelRequestConfirmation = (data: BloodRequest) => {
    const allRequests = store.getState().bloodRequests.bloodRequest;
    const updatedRequests = allRequests.map(req =>
      req._id === data._id ? data : req,
    );
    store.dispatch(setBloodRequests(updatedRequests));
  };

  handleError = (data: string) => {
    Toast.show(data);
  };
}

const webSocketSingleton = new WebSocketSingleton();
export default webSocketSingleton;
