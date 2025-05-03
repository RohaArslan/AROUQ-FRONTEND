import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';
import {useAppSelector} from '../../redux/store';
import DiseasePicker from '../../components/DiseasePicker';
import styles from './styles'; // Import the styles
import {ValueType} from 'react-native-dropdown-picker';
import editProfile from '../../services/user/editProfile';
import {StackNavigationProp} from '@react-navigation/stack';

const ProfileEditScreen = () => {
  const navigation = useNavigation<StackNavigationProp<any>>();
  const {user} = useAppSelector(state => state.user);

  const [name, setName] = useState<string>(user.name || '');
  const [height, setHeight] = useState<number>(user.height);
  const [weight, setWeight] = useState<number>(user.weight);
  const [diseases, setDiseases] = useState<ValueType[]>(
    user.bloodDisease || [],
  );

  const handleSave = async () => {
    try {
      const updatedData = {
        name,
        bloodDisease: diseases,
        height,
        weight,
      };

      const resp = await editProfile(updatedData);

      // TODO: Replace with your API call
      console.log('Updating user with:', resp);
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
      keyboardShouldPersistTaps="handled">
      <View style={styles.container}>
        {/* 🔹 Header */}
        <View style={styles.header}>
          <Pressable onPress={() => navigation.replace('ProfileDetailsScreen')}>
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
          <View style={styles.field}>
            <Text style={styles.label}>Height</Text>
            <View style={styles.valueContainer}>
              <TextInput
                style={styles.value}
                value={height.toString() || ''}
                onChangeText={text => setHeight(Number(text))}
                placeholder="Enter your height (cm)"
                placeholderTextColor="#888"
                keyboardType="number-pad"
              />
            </View>
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Weight</Text>
            <View style={styles.valueContainer}>
              <TextInput
                style={styles.value}
                value={weight.toString() || ''}
                onChangeText={text => setWeight(Number(text))}
                placeholder="Enter your weight"
                placeholderTextColor="#888"
                keyboardType="number-pad"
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
