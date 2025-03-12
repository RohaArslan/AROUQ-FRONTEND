import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';
import {navigate} from '../../navigations/MainNavigator';

// 🔹 Function to Render Each Option Button
const renderOption = (iconName: string, label: string) => {
  return (
    <Pressable
      style={({pressed}) => [
        styles.optionButton,
        pressed && styles.optionButtonPressed,
      ]}
      onPress={() => console.log(`${label} Pressed`)}>
      <MaterialCommunityIcons name={iconName} size={24} color="black" />
      <Text style={styles.optionText}>{label}</Text>
      <MaterialCommunityIcons name="chevron-right" size={24} color="black" />
    </Pressable>
  );
};

const ProfileScreen = () => {
  const navigation = useNavigation();
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const userName = 'Ali Aslam';
  const userAge = 24;
  const userBloodGroup = 'AB+';

  return (
    <ScrollView
      style={styles.scrollContainer}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled">
      {/* 🔹 Title at the Top */}
      <Text style={styles.title}>Your Profile</Text>

      {/* 🔹 Profile Image or Default Icon */}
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

      {/* 🔹 User Name */}
      <Text style={styles.userName}>{userName}</Text>

      {/* 🔹 Age & Blood Group */}
      <Text style={styles.userInfo}>
        {userAge} | {userBloodGroup}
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
        {renderOption('charity', 'Donations History')}
        {renderOption('file-document-outline', 'Terms & Conditions')}
        {renderOption('alert-circle-outline', 'Report a Problem')}
      </View>

      {/* 🔹 Sign Out Button */}
      <Pressable
        style={({pressed}) => [
          styles.signOutButton,
          pressed && styles.signOutButtonPressed,
        ]}
        onPress={() => navigation.navigate('SignInScreen')}>
        <MaterialCommunityIcons name="logout" size={24} color="#9C2A25" />
        <Text style={styles.signOutText}>Sign Out</Text>
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  container: {
    alignItems: 'center',
    paddingVertical: 25,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 10,
  },
  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#9C2A25',
  },
  iconContainer: {
    width: 130,
    height: 130,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 60,
  },
  userName: {
    marginTop: 2,
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
  },
  userInfo: {
    marginTop: 3,
    fontSize: 14,
    color: 'black',
  },
  button: {
    marginTop: 20,
    backgroundColor: '#9C2A25',
    paddingVertical: 7,
    paddingHorizontal: 18,
    borderRadius: 12,
  },
  buttonPressed: {
    backgroundColor: '#750D1D',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  optionsContainer: {
    marginTop: 20,
    width: '90%',
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  optionButtonPressed: {
    backgroundColor: '#F5F5F5',
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    color: 'black',
    marginLeft: 10,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 30,
    padding: 10,
    backgroundColor: '#FFF0F0',
    borderRadius: 10,
  },
  signOutButtonPressed: {
    backgroundColor: '#F8E0E0',
  },
  signOutText: {
    fontSize: 16,
    color: '#9C2A25',
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default ProfileScreen;
