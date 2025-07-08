import React from 'react';
import {View, Text, Pressable, ScrollView} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';
import styles from '../ProfileScreen/styles';
import {StackNavigationProp} from '@react-navigation/stack';
import {useAppSelector} from '../../redux/store';
import logout from '../../services/auth/logout';
import Icon from 'react-native-vector-icons/Feather';
import webSocketSingleton from '../../../socket';

// Helper function to calculate age from the birth date
const calculateAge = (dateOfBirth: string) => {
  const birthDate = new Date(dateOfBirth);
  const currentDate = new Date();
  let age = currentDate.getFullYear() - birthDate.getFullYear();
  const month = currentDate.getMonth() - birthDate.getMonth();
  if (
    month < 0 ||
    (month === 0 && currentDate.getDate() < birthDate.getDate())
  ) {
    age--;
  }
  return age;
};

const ProfileScreen = () => {
  const navigation = useNavigation<StackNavigationProp<any>>();
  const {user} = useAppSelector(state => state.user);

  // Calculate age from dateOfBirth
  const age = calculateAge(user.dateOfBirth);

  const handleLogout = async () => {
    try {
      await logout();
      webSocketSingleton.close();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ScrollView
      style={styles.scrollContainer}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled">
      <Pressable
        style={styles.backButton}
        onPress={() => navigation.navigate('Home')}>
        <MaterialCommunityIcons name="chevron-left" size={28} color="black" />
      </Pressable>
      {/* 🔹 Profile Title */}
      <Text style={styles.title}>Your Profile</Text>

      {/* 🔹 Initials Circle Instead of Image */}
      <View style={styles.iconContainer}>
        <Text style={{fontSize: 48, fontWeight: 'bold', color: '#9C2A25'}}>
          {user?.name?.charAt(0).toUpperCase()}
        </Text>
      </View>

      {/* 🔹 User Info */}
      <Text style={styles.userName}>{user.name}</Text>
      <Text style={styles.userInfo}>
        {age} | {user.bloodGroup}
      </Text>

      {/* 🔹 View Profile Details Button */}
      <Pressable
        style={({pressed}) => [styles.button, pressed && styles.buttonPressed]}
        onPress={() => navigation.navigate('ProfileDetailsScreen')}>
        <Text style={styles.buttonText}>View Profile Details</Text>
      </Pressable>

      {/* 🔹 Options List */}
      <View style={styles.optionsContainer}>
        {renderOption(
          'clipboard-check',
          'Track Your Eligibility',
          'EligibilityScreen',
        )}
        {renderOption('forum-outline', 'My Request', 'MyRequestScreen')}
        {renderOption('charity', 'Donations History', 'DonationHistoryScreen')}
        {renderOption('onepassword', 'Change Password', 'ChangePasswordScreen')}
        {renderOption('onepassword', 'Badges', 'Badges', 'award')}
        {renderOption(
          'file-document-outline',
          'Terms & Conditions',
          'TermsAndCondition',
        )}
        {renderOption(
          'alert-circle-outline',
          'Report a Problem',
          'ReportAProblemScreen',
        )}
      </View>

      {/* 🔹 Sign Out Button */}
      <Pressable
        style={({pressed}) => [
          styles.signOutButton,
          pressed && styles.signOutButtonPressed,
        ]}
        onPress={handleLogout}>
        <MaterialCommunityIcons name="logout" size={24} color="#9C2A25" />
        <Text style={styles.signOutText}>Sign Out</Text>
      </Pressable>
    </ScrollView>
  );
};

/** 🔹 Function to Render Each Option Button */
const renderOption = (
  iconName: string,
  label: string,
  routeName?: string,
  featherIcon?: string,
) => {
  const navigation = useNavigation();

  return (
    
    <Pressable
      style={({pressed}) => [
        styles.optionButton,
        pressed && styles.optionButtonPressed,
      ]}
      onPress={() => {
        if (routeName) {
          navigation.navigate(routeName);
        } else {
          console.log(`${label} Pressed`);
        }
      }}>
      {!featherIcon ? (
        <MaterialCommunityIcons name={iconName} size={24} color="black" />
      ) : (
        <Icon name={featherIcon ?? ''} size={24} color={'black'} />
      )}
      <Text style={styles.optionText}>{label}</Text>
      <MaterialCommunityIcons name="chevron-right" size={24} color="black" />
    </Pressable>
  );
};

export default ProfileScreen;
