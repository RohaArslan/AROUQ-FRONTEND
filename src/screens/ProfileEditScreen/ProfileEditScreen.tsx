import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, Alert, Image } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { useAppSelector } from '../../redux/store';
import DiseasePicker from '../../components/DiseasePicker';
import type { ValueType } from '../../components/DiseasePicker';
import styles from './styles'; // Import styles from styles.ts
import { launchImageLibrary } from 'react-native-image-picker'; // Import image picker
import axios from 'axios'; // Import Axios

// Type definitions for user data
interface User {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  bloodGroup: string;
  bloodDisease: string[];
  dateOfBirth: string;
  profileImage: string;
}

// Type for the API response
interface UpdateResponse {
  id: string;
  name: string;
  phoneNumber: string;
  email: string;
  bloodGroup: string;
  bloodDisease: string[];
  dateOfBirth: string;
}

const ProfileEditScreen = () => {
  const navigation = useNavigation();
  const { user } = useAppSelector((state) => state.user);

  const [password, setPassword] = useState<string>(''); // Password state
  const [showPassword, setShowPassword] = useState<boolean>(false); // Toggle password visibility
  const [diseases, setDiseases] = useState<ValueType[]>(user.bloodDisease || []); // Diseases state
  const [profilePic, setProfilePic] = useState<string>(user.profileImage || 'https://via.placeholder.com/130'); // Profile picture state

  // API base URL
  const API_URL = 'https://your-api-url.com'; // Replace with your actual API base URL

  // Function to handle profile picture change using image picker
  const handleChangeProfilePicture = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 1,
        includeBase64: false, // You can choose to include base64 or not
      },
      (response) => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.errorCode) {
          console.log('ImagePicker Error: ', response.errorCode);
        } else {
          const { uri } = response.assets[0]; // Get the URI of the selected image
          setProfilePic(uri); // Update profile picture with the new image URI
        }
      }
    );
  };

  // Function to handle Save Changes
  const handleSave = async () => {
    try {
      const updatedData = {
        password,
        bloodDisease: diseases,
        profileImage: profilePic,
      };

      const response = await axios.put<UpdateResponse>(`${API_URL}/users/${user.id}`, updatedData);

      if (response.status === 200) {
        Alert.alert('Success', 'Profile updated successfully');
        navigation.goBack(); // Navigate back to the previous screen after success
      } else {
        Alert.alert('Error', 'Failed to update profile');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', 'An error occurred while updating the profile');
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled">
      <View style={styles.container}>
        {/* 🔹 Header */}
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()}>
            <MaterialCommunityIcons name="arrow-left" size={26} color="black" />
          </Pressable>
          <Text style={styles.headerTitle}>Update Profile</Text>
        </View>

        {/* 🔹 Profile Image */}
        <Pressable style={styles.profileImageContainer} onPress={handleChangeProfilePicture}>
          <Image source={{ uri: profilePic }} style={styles.profileImage} />
          <MaterialCommunityIcons
            name="camera"
            size={30}
            color="white"
            style={styles.cameraIcon}
          />
        </Pressable>

        {/* 🔹 Editable Fields */}
        <View style={styles.infoContainer}>
          {/* Password Field */}
          <View style={styles.field}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                placeholder="Enter new password"
                placeholderTextColor="#888"
              />
              <Pressable onPress={() => setShowPassword(!showPassword)}>
                <MaterialCommunityIcons
                  name={showPassword ? 'eye' : 'eye-off'}  {/* Eye icon logic: 'eye' means visible, 'eye-off' means hidden */}
                  size={22}
                  color="#555"
                />
              </Pressable>
            </View>
          </View>

          {/* Disease Picker */}
          <View style={styles.field}>
            <Text style={styles.label}>Diseases (if any)</Text>
            <DiseasePicker disease={diseases} setDisease={setDiseases} />
          </View>
        </View>

        {/* Save Button */}
        <Pressable style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};

export default ProfileEditScreen;
