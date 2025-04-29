import React, {useCallback} from 'react';
import {View, Text, FlatList, TouchableOpacity} from 'react-native';
import {createStyle} from './styles';
import {useAppSelector} from '../../redux/store';
import {darkTheme, lightTheme} from '../../theme/theme';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {
  markAllAsRead,
  setNotifications,
} from '../../redux/slice/notificationSlice';
import {getMarkAsReadNotifications} from '../../services/notification/getNotifications';

const NotificationsScreen = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const style = createStyle(isDarkMode ? darkTheme : lightTheme);
  const {notifications} = useAppSelector(state => state.notifications);

  const navigation = useNavigation();
  const dispatch = useDispatch();

  const getAllMarkAsReadNotification = async () => {
    const readNotification = await getMarkAsReadNotifications();

    dispatch(setNotifications(readNotification));
  };
  useFocusEffect(
    useCallback(() => {
      dispatch(markAllAsRead());
      getAllMarkAsReadNotification();
    }, []),
  );

  // Render message with blood type in bold
  const renderMessage = (message: string) => {
    return message.split(' ').map((word, index) =>
      word.match(/(A\+|A-|B\+|B-|O\+|O-|AB\+|AB-)/) ? (
        <Text key={index} style={style.bloodBold}>
          {word}{' '}
        </Text>
      ) : (
        <Text key={index}>{word} </Text>
      ),
    );
  };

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

      {/* Notifications List */}
      <View style={{flex: 1}}>
        <FlatList
          data={notifications}
          keyExtractor={item => item._id}
          renderItem={({item}) => (
            <View style={[style.notificationItem]}>
              <View style={[style.icon]}>
                <Text style={style.iconText}>{'!'}</Text>
              </View>
              <Text style={style.notificationText}>
                {renderMessage(item.message)}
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
