import React, {useCallback, useEffect, useState} from 'react';
import {Image, ScrollView, Text, TouchableOpacity, View} from 'react-native';
import {ActivityIndicator, Searchbar} from 'react-native-paper';
import {useDispatch} from 'react-redux';
import {createStyles} from './styles';
import {darkTheme, lightTheme} from '../../../theme/theme';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {getChats} from '../../../services/chat/getChat';
import {
  setAllChats,
  setChat,
  setMessages,
} from '../../../redux/slice/chatSlice';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import {useAppSelector} from '../../../redux/store';
import moment from 'moment';
import {User} from '../../../types/user';
import Images from '../../../assets/images';

const Conversation = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const styles = createStyles(isDarkMode ? darkTheme : lightTheme);
  const [name, setName] = useState<string>('');
  const dispatch = useDispatch();
  const {user} = useAppSelector(state => state.user);
  const [loading, setLoading] = useState(true);
  const {allConversation} = useAppSelector(state => state.chat);

  const navigation = useNavigation<any>();

  const filteredUsers = allConversation.filter(conv =>
    conv.participants.some(user =>
      `${user.name}`.toLowerCase().includes(name.toLowerCase()),
    ),
  );

  const getOtherUser = (participants: User[]) => {
    return participants.find(item => item._id !== user.id);
  };

  const handleGetConversations = async () => {
    try {
      const resp = await getChats();
      dispatch(setAllChats(resp));
    } catch (error) {
      console.log(error);
    }
  };

  console.log(allConversation);

  useFocusEffect(
    useCallback(() => {
      handleGetConversations();
      dispatch(setMessages([]));
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 7000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <View style={styles.conversationHeader}>
        <Icon
          onPress={() => navigation.navigate('Home')}
          name="arrow-left"
          size={30}
          color={'#000'}
        />
        <Text style={{fontSize: 25}}>INBOX</Text>
        <View></View>
      </View>
      <View style={{height: 1, backgroundColor: '#000'}}></View>
      <View style={styles.container}>
        <View></View>
        <Searchbar
          mode="bar"
          style={{
            backgroundColor: isDarkMode ? '#353839' : '#F5F5F8',
            borderColor: '#fff',
            borderWidth: 1,
            marginTop: 20,
            marginBottom: 20,
            borderRadius: 999,
            color: '#000',
          }}
          iconColor={isDarkMode ? '#fff' : '#000'}
          placeholderTextColor={`${isDarkMode ? '#fff' : '#000'}`}
          inputStyle={{color: isDarkMode ? '#fff' : '#000'}}
          placeholder="Search Names"
          onChangeText={setName}
          value={name}
        />
        <ScrollView contentContainerStyle={styles.chatBoxWrapper}>
          {allConversation?.length && filteredUsers?.length ? (
            filteredUsers.map((item, index) => {
              const otherUser = getOtherUser(item.participants);
              console.log(otherUser);

              return (
                <TouchableOpacity
                  key={'chatbox' + index}
                  onPress={() => {
                    dispatch(setChat(item));
                    navigation.navigate('ChatArea');
                  }}
                  style={styles.chatContentWrapper}>
                  <View style={styles.chatContent}>
                    <Image
                      style={styles.userIcon}
                      source={isDarkMode ? Images.userLight : Images.user}
                    />
                    <View>
                      <Text style={styles.chatName}>
                        {otherUser && otherUser.name}
                      </Text>
                      {item.lastMessage && (
                        <Text style={styles.userName}>
                          {item.lastMessage &&
                          item.lastMessage.messageType === 'text'
                            ? item.lastMessage.content.slice(0, 15)
                            : item.lastMessage &&
                              item.lastMessage.sender === user.id &&
                              item.messages.length
                            ? 'You sent an image'
                            : otherUser && item.messages.length
                            ? otherUser.name + ' ' + 'sent an image'
                            : ''}
                        </Text>
                      )}
                    </View>
                  </View>
                  <Text style={styles.textTime}>
                    {moment(item.lastMessageTimestamp).format('hh:mm a')}
                  </Text>
                </TouchableOpacity>
              );
            })
          ) : loading ? (
            <ActivityIndicator
              animating={true}
              color={isDarkMode ? '#FD7E14' : '007BFF'}
            />
          ) : (
            <Text style={styles.noData}>No data found</Text>
          )}
        </ScrollView>
      </View>
    </>
  );
};

export default Conversation;
