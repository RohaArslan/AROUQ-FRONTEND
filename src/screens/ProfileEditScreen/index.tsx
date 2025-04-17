import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { useAppSelector } from '../../redux/store';
import DiseasePicker from '../../components/DiseasePicker';
import styles from './styles'; // Import the styles

const ProfileEditScreen = () => {
  const navigation = useNavigation();
  const { user } = useAppSelector(state => state.user);

  const [name, setName] = useState<string>(user.name || '');
  const [currentPassword, setCurrentPassword] = useState<string>(''); // Existing password
  const [newPassword, setNewPassword] = useState<string>(''); // New password
  const [diseases, setDiseases] = useState<ValueType[]>(user.bloodDisease || []);

  const handleSave = async () => {
    try {
      const updatedData = {
        name,
        currentPassword,
        newPassword,
        bloodDisease: diseases,
      };

      // TODO: Replace with your API call
      console.log('Updating user with:', updatedData);
      // await api.updateUser(updatedData); // Example API call
      Alert.alert('Success', 'Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', 'An error occurred while updating the profile');
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.container}>
        {/* 🔹 Header */}
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()}>
            <MaterialCommunityIcons name="arrow-left" size={26} color="black" />
          </Pressable>
          <Text style={styles.headerTitle}>Update Profile</Text>
        </View>

        {/* 🔹 Editable Fields */}
        <View style={styles.infoContainer}>
          {/* Name Field */}
          <View style={styles.field}>
            <Text style={styles.label}>Name</Text>
            <View style={styles.valueContainer}>
              <TextInput
                style={styles.value}
                value={name}
                onChangeText={setName}
                placeholder="Enter your name"
                placeholderTextColor="#888"
              />
            </View>
          </View>

          {/* Current Password Field */}
          <View style={styles.field}>
            <Text style={styles.label}>Current Password</Text>
            <View style={styles.valueContainer}>
              <TextInput
                style={styles.value}
                value={currentPassword}
                onChangeText={setCurrentPassword}
                placeholder="Enter current password"
                placeholderTextColor="#888"
                secureTextEntry
              />
            </View>
          </View>

          {/* New Password Field */}
          <View style={styles.field}>
            <Text style={styles.label}>New Password</Text>
            <View style={styles.valueContainer}>
              <TextInput
                style={styles.value}
                value={newPassword}
                onChangeText={setNewPassword}
                placeholder="Enter new password"
                placeholderTextColor="#888"
                secureTextEntry
              />
            </View>
          </View>

          {/* Disease Picker */}
          <View style={styles.field}>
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
