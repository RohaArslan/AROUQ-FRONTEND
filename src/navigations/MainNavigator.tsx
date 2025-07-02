import React from 'react';
import {
  createNavigationContainerRef,
  NavigationContainer,
  ParamListBase,
} from '@react-navigation/native';
import {CommonActions} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';

import ProfileScreen from '../screens/ProfileScreen';
import SplashScreen from '../screens/SplashScreen';
import DonateWelcomeScreen from '../screens/WelcomeScreen/DonateWelcomeScreen';
import RequestWelcomeScreen from '../screens/WelcomeScreen/RequestWelcomeScreen';
import TrackWelcomeScreen from '../screens/WelcomeScreen/TrackWelcomeScreen';
import SignInScreen from '../screens/Authentication/SignInScreen';
import ForgotPasswordScreen from '../screens/Authentication/ForgotPasswordScreen';
import ResetPasswordScreen from '../screens/Authentication/ResetPasswordScreen';
import NewPasswordScreen from '../screens/Authentication/NewPasswordScreen';
import SignUpScreen from '../screens/Authentication/SignUpScreen';
import TabNavigator from './TabNavigator';
import Conversation from '../screens/Chat/Conversation';
import ChatArea from '../screens/Chat/ChatArea/chatArea';
import ProfileDetailsScreen from '../screens/ProfileDetailsScreen';
import ProfileEditScreen from '../screens/ProfileEditScreen/index.tsx';
import ReportAProblemScreen from '../screens/ReportAProblem';
import DonationHistoryScreen from '../screens/DonationHistory';
import NotificationsScreen from '../screens/Notifications/NotificationScreen.tsx';
import BloodBankScreen from '../screens/BloodBanks/BloodBankList/BloodBankListScreen.tsx';
import BloodBankDetails from '../screens/BloodBanks/BloodBankDetailScreen/BloodBankDetails.tsx';
import RequestDetails from '../screens/BloodRequest/RequestDetails/index.tsx';
import EligibilityInfo from '../screens/BloodRequest/EligibilityInfo/index.tsx';
import MyRequest from '../screens/BloodRequest/MyRequest/index.tsx';
import ChangePassword from '../screens/Authentication/ChangePasswordScreen/index.tsx';
import EditBloodRequest from '../screens/BloodRequest/EditBloodRequest/index.tsx';
import BadgesScreen from '../screens/Badges/index.tsx';
import TermsAndConditionsScreen from '../screens/terms&conditions/TermsAndConditionsScreen.tsx';
import FaqAgent from '../screens/faqAgent/FaqAgentScreen.tsx';
const Stack = createStackNavigator();
export const navigationRef = createNavigationContainerRef<ParamListBase>();
export function navigate(
  name: keyof ParamListBase,
  params?: ParamListBase[keyof ParamListBase],
) {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params);
  }
}

export function replace(
  name: keyof ParamListBase,
  params?: ParamListBase[keyof ParamListBase],
) {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{name, params}],
      }),
    );
  }
}
const MainNavigator = () => {
  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        initialRouteName="SplashScreen"
        screenOptions={{headerShown: false}}>
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen
          name="DonateWelcomeScreen"
          component={DonateWelcomeScreen}
        />
        <Stack.Screen
          name="RequestWelcomeScreen"
          component={RequestWelcomeScreen}
        />
        <Stack.Screen
          name="ProfileDetailsScreen"
          component={ProfileDetailsScreen}
        />
        <Stack.Screen
          name="TrackWelcomeScreen"
          component={TrackWelcomeScreen}
        />
        <Stack.Screen name="SignInScreen" component={SignInScreen} />
        <Stack.Screen
          name="ForgotPasswordScreen"
          component={ForgotPasswordScreen}
        />

        <Stack.Screen
          name="ResetPasswordScreen"
          component={ResetPasswordScreen}
        />
        <Stack.Screen
          name="NotificationScreen"
          component={NotificationsScreen}
        />

        {/* <Stack.Screen name="Home" component={Home} /> */}
        <Stack.Screen name="NewPasswordScreen" component={NewPasswordScreen} />
        <Stack.Screen name="SignUpScreen" component={SignUpScreen} />
        <Stack.Screen name="Home" component={TabNavigator} />
        <Stack.Screen name="Conversation" component={Conversation} />
        <Stack.Screen name="ChatArea" component={ChatArea} />
        <Stack.Screen name="ProfileScreen" component={ProfileScreen} />

        <Stack.Screen name="ProfileEditScreen" component={ProfileEditScreen} />
        <Stack.Screen
          name="ReportAProblemScreen"
          component={ReportAProblemScreen}
        />
        <Stack.Screen
          name="DonationHistoryScreen"
          component={DonationHistoryScreen}
        />
        <Stack.Screen name="RequestDetailScreen" component={RequestDetails} />
        <Stack.Screen name="BloodBankList" component={BloodBankScreen} />
        <Stack.Screen name="BloodBankDetails" component={BloodBankDetails} />
        <Stack.Screen name="EligibilityScreen" component={EligibilityInfo} />
        <Stack.Screen name="ChangePasswordScreen" component={ChangePassword} />
        <Stack.Screen name="MyRequestScreen" component={MyRequest} />
        <Stack.Screen name="EditRequestScreen" component={EditBloodRequest} />
        <Stack.Screen name="Badges" component={BadgesScreen} />

        <Stack.Screen name="FaqAgentScreen" component={FaqAgent} />
        <Stack.Screen
          name="TermsAndCondition"
          component={TermsAndConditionsScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default MainNavigator;
