import React, {useState} from 'react';
import {View, Text, Image, Pressable, ScrollView} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';
import {navigate} from '../../navigations/MainNavigator';
import styles from '../ProfileScreen/styles';
import {StackNavigationProp} from '@react-navigation/stack';
import {useDispatch} from 'react-redux';
import {setTokens} from '../../redux/slice/authSlice';
import {useAppSelector} from '../../redux/store';

// Helper function to calculate age from the birth date
const calculateAge = (dateOfBirth: string) => {
  const birthDate = new Date(dateOfBirth);
  const currentDate = new Date();
  let age = currentDate.getFullYear() - birthDate.getFullYear();
  const month = currentDate.getMonth() - birthDate.getMonth();
  if (month < 0 || (month === 0 && currentDate.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};

const ProfileScreen = () => {
  const navigation = useNavigation<StackNavigationProp<any>>();
  const dispatch = useDispatch();
  const {user} = useAppSelector(state => state.user);

  const [profileImage, setProfileImage] = useState<string | null>(null); // Initialize profileImage state

  // Calculate age from dateOfBirth
  const age = calculateAge(user.dateOfBirth);

  return (
    <ScrollView
      style={styles.scrollContainer}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled">
      {/* 🔹 Profile Title */}
      <Text style={styles.title}>Your Profile</Text>

      {/* 🔹 Profile Image */}
      {/* 
      {profileImage ? (
        <Image source={{uri: profileImage}} style={styles.profileImage} />
      ) : (
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons
            name="account-circle"
            size={130}
            color="gray"
          />
        </View>
      )}
      */}

      {/* 🔹 Initials Circle Instead of Image */}
      <View style={styles.iconContainer}>
        <Text style={{ fontSize: 48, fontWeight: 'bold', color: '#9C2A25' }}>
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
        {renderOption('clipboard-check', 'Track Your Eligibility')}
        {renderOption('history', 'Requests History')}
        {renderOption('charity', 'Donations History', 'DonationHistoryScreen')}
        {renderOption('file-document-outline', 'Terms & Conditions')}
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
        onPress={() => {
          dispatch(setTokens({accessToken: ''}));
          navigation.navigate('SignInScreen');
        }}>
        <MaterialCommunityIcons name="logout" size={24} color="#9C2A25" />
        <Text style={styles.signOutText}>Sign Out</Text>
      </Pressable>
    </ScrollView>
  );
};

/** 🔹 Function to Render Each Option Button */
const renderOption = (iconName: string, label: string, routeName?: string) => {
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
      <MaterialCommunityIcons name={iconName} size={24} color="black" />
      <Text style={styles.optionText}>{label}</Text>
      <MaterialCommunityIcons name="chevron-right" size={24} color="black" />
    </Pressable>
  );
};

export default ProfileScreen;
