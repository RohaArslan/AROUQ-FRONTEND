/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useRef, useState} from 'react';
import {
  Image,
  ImageBackground,
  PermissionsAndroid,
  Platform,
  View,
} from 'react-native';
import Images from '../../../assets/images';
import {createStyles} from './styles';
import {darkTheme, lightTheme} from '../../../theme/theme';
import {ActivityIndicator, Text, TextInput} from 'react-native-paper';
import {FlatList, TouchableOpacity} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';
import {Message, MessageType} from '../../../types/message';
import webSocketSingleton from '../../../../socket';
import {useAppSelector} from '../../../redux/store';
import {useDispatch} from 'react-redux';
import {
  setAllChats,
  setMessage,
  setMessages,
} from '../../../redux/slice/chatSlice';
import {getMessages} from '../../../services/chat/getChat';
import uuid from 'react-native-uuid';
import {formatISOTime} from '../../../utils/format-time';
import moment from 'moment';
import {User} from '../../../types/user';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const ChatArea = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const {user} = useAppSelector(state => state.user);
  const messages = useAppSelector(state => state.chat.messages);
  const navigation = useNavigation<any>();
  const [currentMessage, setCurrentMessage] = useState('');
  const [imageLoader, setImageLoader] = useState<boolean>(false);
  const flatListRef = useRef<any>();
  const dispatch = useDispatch();

  const {conversation} = useAppSelector(state => state.chat);
  const {allConversation} = useAppSelector(state => state.chat);
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>('');
  const [isImageModalVisible, setImageModalVisible] = useState(false);

  const styles = createStyles(isDarkMode ? darkTheme : lightTheme);

  const getOtherUser = (participants: User[]) => {
    return participants.find(item => item._id !== user.id);
  };

  const scrollToBottom = () => {
    if (flatListRef.current) {
      flatListRef.current.scrollToOffset({animated: true, offset: 0});
    }
  };

  const getAllMessages = async () => {
    try {
      setLoading(true);
      const resp = await getMessages(conversation?._id);
      dispatch(setMessages(resp?.messages));
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllMessages();

    return () => {
      dispatch(setMessages([]));
    };
  }, []);

  const renderItem = ({item}: {item: Message}) => {
    return item.messageType === 'text' ? (
      <View
        style={[
          styles.messageContainer,
          typeof item.sender === 'string'
            ? item.sender === user.id
              ? styles.senderMessage
              : styles.receiverMessage
            : item.sender?._id === user.id
            ? styles.senderMessage
            : styles.receiverMessage,
        ]}>
        <Text
          style={[
            typeof item.sender === 'string'
              ? item.sender === user.id
                ? styles.senderMessageText
                : styles.receiverMessagaText
              : item.sender?._id === user.id
              ? styles.senderMessageText
              : styles.receiverMessagaText,
            {fontSize: 14},
          ]}>
          {item.content}
        </Text>
        <Text style={[styles.messageTime, {fontSize: 10}]}>
          {formatISOTime(item.timestamp ?? '')}
        </Text>
      </View>
    ) : (
      <TouchableOpacity
        onPress={() => {
          setImageModalVisible(true);
          setImageUrl(item.content);
        }}
        style={[
          styles.messageContainer,
          typeof item.sender === 'string'
            ? item.sender === user.id
              ? styles.senderMessageImage
              : styles.receiverMessageImage
            : item.sender?._id === user.id
            ? styles.senderMessageImage
            : styles.receiverMessageImage,
        ]}>
        <Image
          source={{uri: item.content}}
          width={150}
          height={150}
          alt="img"
        />
      </TouchableOpacity>
    );
  };

  const handleSendMessage = () => {
    if (currentMessage && conversation) {
      const currentMessageData = {
        content: currentMessage,
        messageType: 'text' as MessageType,
        messageId: 'msg_' + uuid.v4() + `_${Date.now()}`,
        timestamp: moment().toISOString(),
        sender: user.id,
      };

      const updatedConversations = allConversation
        .map(conv => {
          if (conv._id === conversation._id) {
            return {
              ...conv,
              messages: [...conv.messages, currentMessageData],
              lastMessageTimestamp: currentMessageData.timestamp,
              lastMessage: currentMessageData,
            };
          }
          return conv;
        })
        .sort((a, b) =>
          a._id === conversation._id
            ? -1
            : new Date(b.lastMessageTimestamp).getTime() -
              new Date(a.lastMessageTimestamp).getTime(),
        );

      dispatch(setAllChats(updatedConversations));

      webSocketSingleton.sendMessage({
        conversationId: conversation._id,
        message: currentMessageData,
      });
      dispatch(setMessage(currentMessageData));

      setCurrentMessage('');
      scrollToBottom();
    }
  };

  const OpenImageLibrary = async () => {};

  // const requestCameraPermission = async () => {
  //   try {
  //     if (Platform.OS === 'android') {
  //       const granted = await PermissionsAndroid.request(
  //         PermissionsAndroid.PERMISSIONS.CAMERA,
  //         {
  //           title: 'Camera Permission',
  //           message: 'This app needs access to your camera to take photos.',
  //           buttonNeutral: 'Ask Me Later',
  //           buttonNegative: 'Cancel',
  //           buttonPositive: 'OK',
  //         },
  //       );
  //       return granted === PermissionsAndroid.RESULTS.GRANTED;
  //     }
  //     return true;
  //   } catch (err) {
  //     console.warn(err);
  //     return false;
  //   }
  // };

  const openCamera = async () => {};

  return (
    <>
      <View style={styles.container}>
        <View style={styles.chatAreaHeader}>
          <View style={styles.chatAreaHeaderLeft}>
            <TouchableOpacity onPress={() => navigation.pop()}>
              <Image
                width={10}
                style={styles.backArrow}
                height={10}
                source={!isDarkMode ? Images.backArrow : Images.backArrowLight}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <Image
                width={10}
                style={styles.backArrow}
                height={10}
                source={!isDarkMode ? Images.user : Images.userLight}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <View style={styles.chatAreaHeaderText}>
                <Text style={[styles.chatName, {fontSize: 14}]}>
                  {conversation &&
                    getOtherUser(conversation?.participants)?.name}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <ImageBackground source={Images.chatBg} style={styles.chatBackground}>
        <FlatList
          style={styles.chatBox}
          ListEmptyComponent={
            messages?.length === 0 && loading ? (
              <ActivityIndicator
                animating={true}
                color={isDarkMode ? '#FD7E14' : '007BFF'}
              />
            ) : (
              <></>
            )
          }
          ref={flatListRef}
          data={messages}
          inverted
          renderItem={renderItem}
          keyExtractor={(_, index) => index + 'message'}
        />
      </ImageBackground>
      <View style={styles.inputWrapper}>
        <View
          style={[
            styles.textInputContainer,
            {backgroundColor: isDarkMode ? '#3b444b' : '#fff'},
          ]}>
          <TextInput
            style={[
              styles.textInput,
              {backgroundColor: isDarkMode ? '#3b444b' : '#fff', fontSize: 16},
            ]}
            textColor={isDarkMode ? '#fff' : '#000'}
            placeholder="Type a message..."
            value={currentMessage}
            placeholderTextColor={isDarkMode ? '#bdbcbc;' : '#000'}
            onChangeText={setCurrentMessage}
            underlineColor="transparent"
            activeOutlineColor="transparent"
            activeUnderlineColor="transparent"
          />
          <View style={styles.mediaContainer}>
            {imageLoader ? (
              <ActivityIndicator
                animating
                color={isDarkMode ? '#FD7E14' : '#007BFF'}
              />
            ) : (
              <View style={styles.btnWrapper}>
                <TouchableOpacity onPress={OpenImageLibrary}>
                  <MaterialCommunityIcons
                    name="paperclip"
                    color={isDarkMode ? '#fff' : '#000'}
                    size={25}
                  />
                </TouchableOpacity>
                <TouchableOpacity onPress={openCamera}>
                  <Image
                    style={styles.icon}
                    source={!isDarkMode && Images.camera}
                  />
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>

        {/* Send Button */}
        <TouchableOpacity
          style={styles.sendButton}
          onPress={() => handleSendMessage()}>
          <Image style={styles.sendIcon} source={Images.send} />
        </TouchableOpacity>
      </View>
    </>
  );
};

export default ChatArea;
