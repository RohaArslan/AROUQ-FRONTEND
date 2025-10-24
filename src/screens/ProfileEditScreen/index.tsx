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
import ErrorToast from '../../components/ErrorToast';
import {pick, types} from '@react-native-documents/picker';
import {uploadMedia} from '../../services/upload';
import {ActivityIndicator} from 'react-native-paper';
// import DocumentPicker, {
//   DocumentPickerResponse,
//   types,
// } from 'react-native-document-picker';
const ProfileEditScreen = () => {
  const navigation = useNavigation<StackNavigationProp<any>>();
  const {user} = useAppSelector(state => state.user);
  const [bloodworkFiles, setBloodworkFiles] = useState<any[]>([]);
  const [name, setName] = useState<string>(user.name || '');
  const [loader, setLoader] = useState<boolean>(false);
  const [height, setHeight] = useState<number>(user.height);
  const [weight, setWeight] = useState<number>(user.weight);
  const [diseases, setDiseases] = useState<ValueType[]>(
    user.bloodDisease || [],
  );
  const handleFilePick = async () => {
    try {
      const results = await pick({
        allowMultiSelection: false,
        type: [types.pdf],
      });

      if (results && results.length > 0) {
        const validFiles = results.filter(file => {
          return file.size && file.size <= 20 * 1024 * 1024 && file.name;
        });

        if (validFiles.length < results.length) {
          ErrorToast('Some files were too large (max 20MB) or invalid');
        }

        setBloodworkFiles(prev => [
          ...prev,
          ...validFiles.map(file => ({
            uri: file.uri,
            name: file.name ?? 'unknown',
            type: file.type ?? 'application/pdf',
            size: file.size ?? 0,
          })),
        ]);
      } else {
        ErrorToast('No files selected');
      }
    } catch (err) {
      console.error('File pick failed:', err);
      ErrorToast('File selection failed');
    }
  };

  const removeFile = (index: number) => {
    const newFiles = [...bloodworkFiles];
    newFiles.splice(index, 1);
    setBloodworkFiles(newFiles);
  };

  const handleSave = async () => {
    setLoader(true);
    let files: string[] = [];
    if (bloodworkFiles.length > 0) {
      const formData = new FormData();
      bloodworkFiles.forEach(file => {
        formData.append('files', {
          uri: file.uri,
          name: file.name,
          type: file.type,
        } as any);
      });
      const resp: any = await uploadMedia(formData);
      files = resp.map((file: any) => file.url);
    }
    try {
      const updatedData = {
        name,
        bloodDisease: diseases,
        height,
        weight,
        bloodReports: files.length > 0 ? files : user.bloodReports,
      };

      const resp = await editProfile(updatedData);
      Alert.alert('Success', 'Profile updated successfully!');
      setLoader(false);
      navigation.goBack();
    } catch (error: any) {
      console.error('Error updating profile:', error);
      setLoader(false);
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
        {/* Bloodwork Upload Field */}
        <View style={styles.field}>
          <Text style={styles.label}>
            Bloodwork Reports<Text style={styles.requiredAsterisk}>*</Text>
          </Text>

          <Text style={styles.subLabel}>CBC (PDF, max 20MB)</Text>

          <Pressable style={styles.uploadButton} onPress={handleFilePick}>
            <MaterialCommunityIcons
              name="file-upload-outline"
              size={20}
              color="#888"
              style={{marginRight: 10}}
            />
            <Text style={styles.uploadButtonText}>
              {bloodworkFiles.length > 0
                ? 'Add More Files'
                : 'Select PDF Files'}
            </Text>
          </Pressable>

          {/* Show existing files from DB */}
          {user.bloodReports?.map((file, index) => {
            const fileName = file?.split('/').pop(); // Extracts the filename from the URL

            return (
              <View
                key={`existing-${index}`}
                style={styles.existingFileItemContainer}>
                <MaterialCommunityIcons
                  name="file-check"
                  size={20}
                  color="#4CAF50"
                />
                <Text
                  style={styles.fileNameText}
                  numberOfLines={1}
                  ellipsizeMode="middle">
                  {fileName || 'Previously uploaded file'}
                </Text>
              </View>
            );
          })}

          {/* Show newly uploaded files */}
          {bloodworkFiles.map((file, index) => (
            <View key={`new-${index}`} style={styles.fileItemContainer}>
              <MaterialCommunityIcons
                name="file-pdf-box"
                size={20}
                color="#9C2A25"
              />
              <Text
                style={styles.fileNameText}
                numberOfLines={1}
                ellipsizeMode="middle">
                {file.name}
              </Text>
              <Pressable
                style={styles.removeIcon}
                onPress={() => removeFile(index)}>
                <MaterialCommunityIcons
                  name="close-circle-outline"
                  size={20}
                  color="#9C2A25"
                />
              </Pressable>
            </View>
          ))}
        </View>
        {/* Save Button */}
        <Pressable
          disabled={loader}
          style={styles.saveButton}
          onPress={handleSave}>
          {!loader ? (
            <Text style={styles.saveButtonText}>Save Changes</Text>
          ) : (
            <ActivityIndicator animating={true} color={'007BFF'} />
          )}
        </Pressable>
      </View>
    </ScrollView>
  );
};

export default ProfileEditScreen;
