import React from 'react';
import {Text, View} from 'react-native';
import {useAppSelector} from '../../redux/store';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {darkTheme, lightTheme} from '../../theme/theme';
import {createStyle} from './styles';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const Home = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const navigation = useNavigation<StackNavigationProp<any>>();
  const styles = createStyle(isDarkMode ? darkTheme : lightTheme);

  return (
    <View style={styles.homeWrapper}>
      <View style={styles.homeHeader}>
        <Text style={styles.companyName}>AROUQ</Text>
        <View style={styles.iconContainer}>
          <Icon
            onPress={() => navigation.push('Conversation')}
            name="chat"
            color={'#000'}
            size={25}
          />
          <Icon
            onPress={() => navigation.navigate('NotificationScreen')} // ✅ Ensure this matches MainNavigator
            name="bell" // Bell icon for notifications
            color={'#000'}
            size={25}
          />
        </View>
      </View>
    </View>
  );
};

export default Home;
