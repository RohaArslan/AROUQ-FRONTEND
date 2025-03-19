import React, {useEffect, useState} from 'react';
import {View, Text, FlatList, TouchableOpacity} from 'react-native';
import {createStyle} from './styles';
import CommonStyles from '../../assets/CommonStyles';
import {useAppSelector} from '../../redux/store';
import {darkTheme, lightTheme} from '../../theme/theme';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const NotificationsScreen = ({navigation}) => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const commonStyle = CommonStyles(isDarkMode ? darkTheme : lightTheme);
  const style = createStyle(isDarkMode ? darkTheme : lightTheme);

  const [notifications, setNotifications] = useState([
    {
      id: '1',
      message: 'BLOOD TYPE B+ REQUIRED NEAR BY YOUR LOCATION',
      type: 'urgent',
      unread: true,
    },
    {
      id: '2',
      message: 'BLOOD TYPE A- REQUIRED NEAR BY YOUR LOCATION',
      type: 'urgent',
      unread: true,
    },
    {
      id: '3',
      message: 'BLOOD TYPE O+ REQUIRED NEAR BY YOUR LOCATION',
      type: 'urgent',
      unread: true,
    },
    {
      id: '4',
      message: 'BLOOD TYPE AB+ REQUIRED NEAR BY YOUR LOCATION',
      type: 'urgent',
      unread: true,
    },
    {
      id: '5',
      message: 'BLOOD TYPE B+ REQUIRED NEAR BY YOUR LOCATION',
      type: 'info',
      unread: false,
    },
    {
      id: '6',
      message: 'BLOOD TYPE A- REQUIRED NEAR BY YOUR LOCATION',
      type: 'info',
      unread: false,
    },
    {
      id: '7',
      message: 'BLOOD TYPE O+ REQUIRED NEAR BY YOUR LOCATION',
      type: 'info',
      unread: false,
    },
    {
      id: '8',
      message: 'BLOOD TYPE AB+ REQUIRED NEAR BY YOUR LOCATION',
      type: 'info',
      unread: false,
    },
    {
      id: '9',
      message: 'BLOOD TYPE AB+ REQUIRED NEAR BY YOUR LOCATION',
      type: 'info',
      unread: false,
    },
  ]);

  // Mark notifications as read when the screen is opened
  useEffect(() => {
    setNotifications(prevNotifications =>
      prevNotifications.map(notification => ({...notification, unread: false})),
    );
  }, []);

  // Render message with blood type in bold
  const renderMessage = (message, isUnread) => {
    return message.split(' ').map((word, index) =>
      word.match(/(A\+|A-|B\+|B-|O\+|O-|AB\+|AB-)/) ? (
        <Text
          key={index}
          style={isUnread ? style.bloodBoldUnread : style.bloodBold}>
          {word}{' '}
        </Text>
      ) : (
        <Text key={index}>{word} </Text>
      ),
    );
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <View style={style.container}>
      {/* Back Button */}
      <TouchableOpacity
        style={style.backButton}
        onPress={() => navigation.goBack()}>
        <Icon name="chevron-left" size={35} color={style.backIcon.color} />
      </TouchableOpacity>

      {/* Header */}
      <Text style={style.header}>Notifications</Text>

      {/* Dynamic Unread Notifications Counter */}
      {unreadCount > 0 && (
        <Text style={style.unreadCounter}>
          <Text style={style.unreadCountNumber}>{unreadCount}</Text> NEW
          NOTIFICATIONS
        </Text>
      )}

      {/* Notifications List */}
      <View style={{flex: 1}}>
        <FlatList
          data={notifications}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <View
              style={[
                style.notificationItem,
                item.unread && style.unreadBackground,
              ]}>
              <View
                style={[
                  style.icon,
                  item.type === 'urgent' ? style.urgentIcon : style.infoIcon,
                ]}>
                <Text style={style.iconText}>
                  {item.type === 'urgent' ? '!' : 'i'}
                </Text>
              </View>
              <Text style={style.notificationText}>
                {renderMessage(item.message, item.unread)}
              </Text>
            </View>
          )}
          contentContainerStyle={{flexGrow: 1, paddingBottom: 20}}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />
      </View>
    </View>
  );
};

export default NotificationsScreen;
