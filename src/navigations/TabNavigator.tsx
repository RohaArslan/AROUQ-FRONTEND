import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Home from '../screens/Home';
import {View, TouchableOpacity, StyleSheet, Pressable} from 'react-native';
import {TouchableOpacityProps} from 'react-native';
import ProfileScreen from '../screens/ProfileScreen';
import Icon from 'react-native-vector-icons/Feather';

import {useAppSelector} from '../redux/store';
import {Text} from 'react-native-gesture-handler';
import {StackNavigationProp} from '@react-navigation/stack';
import {useNavigation} from '@react-navigation/native';
import CreateRequestScreen from '../screens/BloodRequest/CreateRequest';
import BloodBankScreen from '../screens/BloodBanks/BloodBankList/BloodBankListScreen';
import Fonts from '../styles/font';
import Discover from '../screens/Discover';
import Images from '../assets/images/index';

import { Image } from 'react-native-animatable';
const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const navigation = useNavigation<StackNavigationProp<any>>();
  const {unreadCount} = useAppSelector(state => state.notifications);

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarActiveTintColor: '#9C2A25',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          height: 75, // Increase height a bit
          paddingBottom: 2, // More bottom padding
          paddingTop: 4,
          // borderTopLeftRadius: 20,
          // borderTopRightRadius: 20,
          backgroundColor: 'white',
          elevation: 15, // Android shadow
          borderTopWidth: 0, // Optional cleaner look
          shadowColor: '#000', // iOS shadow
          shadowOffset: {width: 0, height: -5},
          shadowOpacity: 100,
          shadowRadius: 10,
        },
        tabBarShowLabel: false,
      }}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          header: () => (
            <View style={styles.homeHeader}>
              <Text style={styles.companyName}>AROUQ</Text>

              <View style={styles.iconContainer}>
                <Pressable onPress={() => navigation.navigate('FaqAgentScreen')}>
                  <Image
                    source={Images.chatbot}
                    style={styles.chatBotIcon}
                    resizeMode="contain"
                  />
                </Pressable>
                <Icon
                  onPress={() => navigation.push('Conversation')}
                  name="message-square"
                  color={'#000'}
                  size={25}
                />
                <Pressable
                  onPress={() => navigation.navigate('NotificationScreen')}>
                  <Icon name="bell" color={'#000'} size={25} />
                  {unreadCount > 0 && (
                    <View style={styles.badgeContainer}>
                      <Text style={styles.badgeText}>
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </Text>
                    </View>
                  )}
                </Pressable>
              </View>
            </View>
          ),
          tabBarIcon: ({color, size}) => (
            <Icon name="home" color={color} size={29} />
          ),
        }}
      />
      <Tab.Screen
        component={Discover}
        name="Discover"
        options={{
          header: () => <></>,
          tabBarIcon: ({color, size}) => (
            <Icon name="compass" color={color} size={29} />
          ),
        }}
      />

      <Tab.Screen
        name="Create Request"
        component={CreateRequestScreen}
        options={{
          header: () => (
            <View
              style={{
                ...styles.leftArrow,
                backgroundColor: isDarkMode ? '#333' : '#fff',
              }}>
              {/* Left Arrow Button */}
              <Icon
                name="chevron-left"
                size={25}
                color={isDarkMode ? '#fff' : '#000'}
                onPress={() => navigation.push('Home')}
              />

              {/* Center Title */}
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: 'bold',
                  color: isDarkMode ? '#fff' : '#000',
                }}>
                Create Request
              </Text>

              {/* Right Empty View (to balance the layout) */}
              <View style={{width: 25}} />
            </View>
          ),
          tabBarButton: props => (
            <TouchableOpacity
              {...(props as TouchableOpacityProps)}
              style={styles.customButton}
              onPress={props.onPress}>
              <View style={styles.innerCircle}>
                <MaterialCommunityIcons name="water" color="#fff" size={30} />
              </View>
            </TouchableOpacity>
          ),
        }}
      />
      <Tab.Screen
        name="Blood Banks"
        component={BloodBankScreen}
        options={{
          header: () => <></>,
          tabBarIcon: ({color, size}) => (
            <MaterialCommunityIcons
              name="home-city-outline"
              color={color}
              size={30}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          header: () => <></>,
          tabBarIcon: ({color, size}) => (
            <Icon name="user" color={color} size={30} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
const styles = StyleSheet.create({
  customButton: {
    top: -30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerCircle: {
    width: 75,
    height: 75,
    backgroundColor: '#8B0000', // Dark Red color for the middle button
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
  chatBotIcon: {
    width: 25,
    height: 25,
    marginRight: 10, // spacing between icons
  },
  leftArrow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    height: 50,
  },
  companyName: {
    color: '#9C2A25',
    fontSize: 30,
    fontFamily: Fonts.poppinsBold,
  },
  homeHeader: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingTop: 10,
    backgroundColor: 'white',
  },
  iconContainer: {
    flexDirection: 'row',
    gap: 15, // Space between icons
  },
  notificationIcon: {
    marginLeft: 10, // Adjust spacing if needed
  },
  badgeContainer: {
    position: 'absolute',
    right: -5,
    top: -5,
    backgroundColor: 'red',
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 1,
    minWidth: 18,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },

  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
});
export default TabNavigator;
