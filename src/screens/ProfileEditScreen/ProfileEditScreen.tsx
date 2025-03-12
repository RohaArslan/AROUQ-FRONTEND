import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';

const ProfileEditScreen = () => {
  const navigation = useNavigation();

  // User Information (Editable Fields)
  const [name, setName] = useState('Sara Khan');
  const [age, setAge] = useState('24');
  const [bloodGroup, setBloodGroup] = useState('AB+');
  const [email, setEmail] = useState('sarakhan2@gmail.com');
  const [dob, setDob] = useState('24 July, 2003');
  const [password, setPassword] = useState('********');
  const [diseases, setDiseases] = useState('None');

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled">
      <View style={styles.container}>
        {/* 🔹 Header with Back Button */}
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()}>
            <MaterialCommunityIcons name="arrow-left" size={26} color="black" />
          </Pressable>
          <Text style={styles.headerTitle}>Edit Profile</Text>
        </View>

        {/* 🔹 Profile Image or Default Icon */}
        <View style={styles.profileImageContainer}>
          <Image
            source={{uri: 'https://via.placeholder.com/130'}}
            style={styles.profileImage}
          />
          <MaterialCommunityIcons
            name="account-circle"
            size={130}
            color="gray"
            style={styles.profileIcon}
          />
        </View>

        {/* 🔹 Editable Profile Fields */}
        <View style={styles.infoContainer}>
          {renderEditableField('Name', name, setName)}
          {renderEditableField('Age', age, setAge)}
          {renderEditableField('Blood Group', bloodGroup, setBloodGroup)}
          {renderEditableField('Email Address', email, setEmail)}
          {renderEditableField('Date of Birth', dob, setDob)}
          {renderEditableField('Password', password, setPassword, true)}
          {renderEditableField('Any Diseases', diseases, setDiseases)}
        </View>

        {/* 🔹 Save Button */}
        <Pressable
          style={styles.saveButton}
          onPress={() => console.log('Profile Saved')}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
        </Pressable>
      </View>
    </ScrollView>
  );

  // 🔹 Function to Render Editable Input Fields
  function renderEditableField(
    label: string,
    value: string,
    setValue: (text: string) => void,
    isPassword: boolean = false,
  ) {
    return (
      <View style={styles.field}>
        <Text style={styles.label}>{label}</Text>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={setValue}
          secureTextEntry={isPassword} // Hide text if it's a password field
          placeholder={label} // Show label as a placeholder
          placeholderTextColor="#888"
        />
      </View>
    );
  }
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  headerTitle: {
    flex: 1, // Ensures the title takes available space and is centered
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
  },

  scrollContainer: {
    flexGrow: 1, // Allows the scroll view to grow beyond screen height
    paddingBottom: 50, // Adds space at the bottom
  },
  container: {
    backgroundColor: 'white',
    padding: 20,
  },

  profileImageContainer: {
    alignSelf: 'center',
    position: 'relative',
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 2,
    borderColor: '#9C2A25',
  },
  profileIcon: {
    position: 'absolute',
  },
  infoContainer: {
    marginTop: 5,
  },
  field: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: 'gray',
    marginBottom: 5,
  },
  input: {
    backgroundColor: '#E0E0E0', // Light gray background
    borderRadius: 8,
    paddingVertical: 12, // More padding for better text alignment
    paddingHorizontal: 15,
    fontSize: 16,
    color: 'black',
    height: 54,
  },
  saveButton: {
    marginTop: 20,
    backgroundColor: '#9C2A25',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ProfileEditScreen;
