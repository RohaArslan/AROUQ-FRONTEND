import React, {useEffect, useState} from 'react';
import {View, Text, FlatList, TouchableOpacity} from 'react-native';
import {createStyle} from './styles';
import {useAppSelector} from '../../redux/store';
import {darkTheme, lightTheme} from '../../theme/theme';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';
import {notificationData} from '../../mockData/notification';

const NotificationsScreen = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const style = createStyle(isDarkMode ? darkTheme : lightTheme);
  const navigation = useNavigation();

  const [notifications, setNotifications] = useState(notificationData);

  // Mark notifications as read when the screen is opened
  useEffect(() => {
    setNotifications(prevNotifications =>
      prevNotifications.map(notification => ({...notification, unread: false})),
    );
  }, []);

  // Render message with blood type in bold
  const renderMessage = (message: string, isUnread: boolean) => {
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
