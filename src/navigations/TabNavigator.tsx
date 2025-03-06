import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useAppSelector} from '../redux/store';
import {darkTheme, lightTheme} from '../theme/theme';
import Home from '../screens/Home';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarStyle: {
          backgroundColor: isDarkMode
            ? darkTheme.colors.background
            : lightTheme.colors.background,
        },
        tabBarActiveTintColor: isDarkMode
          ? darkTheme.colors.primary
          : lightTheme.colors.primary,
        headerStyle: {
          backgroundColor: isDarkMode
            ? darkTheme.colors.background
            : lightTheme.colors.background,
          borderBottomColor: '#B0B0B0',
          borderBottomWidth: 1,
        },
        headerTintColor: isDarkMode
          ? darkTheme.colors.text
          : lightTheme.colors.text,
        headerTitleAlign: 'center',
        tabBarShowLabel: false,
      }}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          header: () => <></>,
          tabBarIcon: ({color, size}) => (
            <MaterialCommunityIcons name="home" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        component={() => <></>}
        name="Chats"
        options={{
          tabBarIcon: ({color, size}) => (
            <MaterialCommunityIcons name="chat" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        component={() => <></>}
        name="EmergencyContacts"
        options={{
          headerShown: false,

          tabBarIcon: ({color, size}) => (
            <MaterialCommunityIcons
              name="alarm-light"
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tab.Screen
        component={() => <></>}
        name="Settings"
        options={{
          tabBarIcon: ({color, size}) => (
            <MaterialCommunityIcons name="cog" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
