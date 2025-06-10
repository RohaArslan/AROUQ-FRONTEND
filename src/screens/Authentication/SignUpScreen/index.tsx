import React, {useState} from 'react';
import DatePicker from 'react-native-date-picker';
import {pick, types} from '@react-native-documents/picker';
import {TouchableOpacity} from 'react-native';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import CommonStyles from '../../../assets/CommonStyles';
import {darkTheme, lightTheme} from '../../../theme/theme';
import {useAppSelector} from '../../../redux/store';
import {StackNavigationProp} from '@react-navigation/stack';
import {useNavigation} from '@react-navigation/native';
import {createStyle} from './styles';
import {Controller, useForm} from 'react-hook-form';
import {ActivityIndicator, Button, TextInput} from 'react-native-paper';
import {z} from 'zod';
import {zodResolver} from '@hookform/resolvers/zod';
import DropDownPicker, {ValueType} from 'react-native-dropdown-picker';
import DiseasePicker from '../../../components/DiseasePicker';
import Fonts from '../../../styles/font';
import register from '../../../services/auth/register';
import ErrorToast from '../../../components/ErrorToast';
import {Toast} from 'react-native-toast-notifications';
import {
  verifyMinimumAge,
  normalizeBirthDate,
} from '../../../utils/ageVerification';
import {uploadMedia} from '../../../services/upload';
const formSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, 'Phone number is required')
    .max(11, 'Please enter a valid phone number')
    .min(11, 'Please enter a valid phone number'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  confirmPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters long'),
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Please enter a valid email address'),
  height: z
    .number({
      required_error: 'Height is required',
      invalid_type_error: 'Height must be a number',
    })
    .min(50, 'Height must be at least 50 cm')
    .max(300, 'Height must be at most 300 cm'),

  weight: z
    .number({
      required_error: 'Weight is required',
      invalid_type_error: 'Weight must be a number',
    })
    .min(20, 'Weight must be at least 20 kg')
    .max(300, 'Weight must be at most 300 kg'),
});

const SignUpScreen = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const navigation = useNavigation<StackNavigationProp<any>>();
  const [showPassword, setShowPassword] = useState(false);
  const [value, setValue] = useState<string | null>(null);
  const [items, setItems] = useState([
    {label: 'A+', value: 'A+'},
    {label: 'A-', value: 'A-'},
    {label: 'B+', value: 'B+'},
    {label: 'B-', value: 'B-'},
    {label: 'O+', value: 'O+'},
    {label: 'O-', value: 'O-'},
    {label: 'AB+', value: 'AB+'},
    {label: 'AB-', value: 'AB-'},
  ]);
  type BloodworkFile = any;

  const [bloodworkFiles, setBloodworkFiles] = useState<BloodworkFile[]>([]);
  const commonStyle = CommonStyles(isDarkMode ? darkTheme : lightTheme);
  const styles = createStyle(isDarkMode ? darkTheme : lightTheme);
  const [date, setDate] = useState<Date>();
  const [open, setOpen] = useState<boolean>(false);
  const [dob, setDOB] = useState<boolean>(false);
  const [disease, setDisease] = useState<ValueType[]>([]);
  const [loader, setLoader] = useState<boolean>(false);

  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const handleSignUp = async (values: {
    name: string;
    phoneNumber: string;
    email: string;
    password: string;
    confirmPassword: string;
  }) => {
    setLoader(true);
    if (value === null) {
      ErrorToast('Please enter your blood group');
      return;
    }
    if (!date) {
      ErrorToast('Please enter your date of birth');
      return;
    }

    const normalizeDate = normalizeBirthDate(date);
    if (!verifyMinimumAge(normalizeDate)) {
      return;
    }
    let bloodReports: string[] = [];

    if (bloodworkFiles?.length) {
      if (bloodworkFiles.length !== 3) {
        ErrorToast('Upload all 3 files');
        return;
      }

      const formData = new FormData();
      bloodworkFiles.forEach(file => {
        formData.append('files', {
          uri: file.uri,
          name: file.name,
          type: file.type,
        } as any);
      });

      const resp: any = await uploadMedia(formData);
      bloodReports = resp.map((file: any) => file.url);
    }

    const signUpData = {
      ...values,
      bloodGroup: value,
      bloodDisease: disease,
      dateOfBirth: date,
      bloodReports,
    };

    try {
      await register(signUpData as any);
      setLoader(false);
      navigation.push('ResetPasswordScreen', {
        email: values.email,
        signup: true,
      });
      Toast.show('Otp Sent to email for verification');
    } catch (error: any) {
      setLoader(false);
      ErrorToast(error.message);
    }
  };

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
    const newFiles = [...bloodworkFiles!];
    newFiles.splice(index, 1);
    setBloodworkFiles(newFiles);
  };
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{flex: 1}}>
      <ScrollView
        style={[commonStyle.authContainer, {height: '100%'}]}
        contentContainerStyle={{paddingBottom: 20}}
        keyboardShouldPersistTaps="handled">
        <Icon
          onPress={() => navigation.navigate('SignInScreen')}
          name="arrow-left"
          size={25}
          color={isDarkMode ? '#fff' : '#000'}
          style={styles.backArrow}
        />
        <View style={styles.signUpContainer}>
          <View>
            <Text style={styles.signUpText}>Create an account</Text>
            <Text style={styles.signUpDesc}>
              Already have an account?{' '}
              <Text
                onPress={() => navigation.navigate('SignInScreen')}
                style={styles.signInText}>
                Sign in
              </Text>
            </Text>
          </View>
          <View>
            <Controller
              name="name"
              control={control}
              render={({field: {onChange, value}}) => (
                <>
                  <View style={styles.inputHeader}>
                    <Text style={styles.text_title}>Name*</Text>
                  </View>

                  <TextInput
                    outlineColor="transparent"
                    outlineStyle={{borderRadius: 10}}
                    style={{
                      backgroundColor: '#FFF1F1',
                      height: 64,
                      marginBottom: 5,
                    }}
                    placeholderTextColor={'#A9A9A9'}
                    placeholder="Name"
                    value={value}
                    onChangeText={onChange}
                    mode="outlined"
                    keyboardType="default"
                    error={!!errors.name}
                    textColor={isDarkMode ? '#fff' : '#000'}
                  />
                </>
              )}
            />
            {errors.name && (
              <Text style={[styles.error]}>
                {errors.name.message as string}
              </Text>
            )}{' '}
          </View>
          <View>
            <Controller
              name="phoneNumber"
              control={control}
              render={({field: {onChange, value}}) => (
                <>
                  <View style={styles.inputHeader}>
                    <Text style={styles.text_title}>Phone Number*</Text>
                  </View>
                  <TextInput
                    textColor={isDarkMode ? '#fff' : '#000'}
                    outlineColor="transparent"
                    outlineStyle={{borderRadius: 10}}
                    style={{
                      backgroundColor: '#FFF1F1',
                      height: 64,
                      marginBottom: 5,
                    }}
                    placeholderTextColor={'#A9A9A9'}
                    placeholder="Phone Number"
                    value={value}
                    onChangeText={onChange}
                    mode="outlined"
                    keyboardType="number-pad"
                    autoCapitalize="none"
                    maxLength={11}
                    error={!!errors.phoneNumber}
                  />
                </>
              )}
            />
            {errors.phoneNumber && (
              <Text style={[styles.error]}>
                {errors.phoneNumber.message as string}
              </Text>
            )}{' '}
          </View>
          <View>
            <Controller
              name="password"
              control={control}
              render={({field: {onChange, value}}) => (
                <>
                  <View style={styles.inputHeader}>
                    <Text style={styles.text_title}>Password*</Text>
                  </View>
                  <TextInput
                    textColor={isDarkMode ? '#fff' : '#000'}
                    outlineColor="transparent"
                    outlineStyle={{borderRadius: 10}}
                    style={{
                      backgroundColor: '#FFF1F1',
                      height: 64,
                      marginBottom: 5,
                    }}
                    placeholderTextColor={'#A9A9A9'}
                    placeholder="Password"
                    value={value}
                    // secureTextEntry
                    onChangeText={onChange}
                    mode="outlined"
                    keyboardType="default"
                    autoCapitalize="none"
                    secureTextEntry={!showPassword}
                    right={
                      <TextInput.Icon
                        icon={showPassword ? 'eye-off-outline' : 'eye'}
                        onPress={() => setShowPassword(!showPassword)}
                        size={25}
                        color={isDarkMode ? '#fff' : '#000'}
                      />
                    }
                    error={!!errors.password}
                  />
                </>
              )}
            />
            {errors.password && (
              <Text style={[styles.error]}>
                {errors.password.message as string}
              </Text>
            )}
          </View>
          <View>
            <Controller
              name="confirmPassword"
              control={control}
              render={({field: {onChange, value}}) => (
                <>
                  <View style={styles.inputHeader}>
                    <Text style={styles.text_title}>Confirm Password*</Text>
                  </View>
                  <TextInput
                    textColor={isDarkMode ? '#fff' : '#000'}
                    outlineColor="transparent"
                    outlineStyle={{borderRadius: 10}}
                    style={{
                      backgroundColor: '#FFF1F1',
                      height: 64,
                      marginBottom: 5,
                    }}
                    placeholderTextColor={'#A9A9A9'}
                    placeholder="Confirm Password"
                    value={value}
                    onChangeText={onChange}
                    mode="outlined"
                    keyboardType="default"
                    autoCapitalize="none"
                    secureTextEntry={!showPassword}
                    right={
                      <TextInput.Icon
                        icon={showPassword ? 'eye-off-outline' : 'eye'}
                        onPress={() => setShowPassword(!showPassword)}
                        size={25}
                        color={isDarkMode ? '#fff' : '#000'}
                      />
                    }
                    error={!!errors.confirmPassword}
                  />
                </>
              )}
            />
            {errors.confirmPassword && (
              <Text style={[styles.error]}>
                {errors.confirmPassword.message as string}
              </Text>
            )}
          </View>
          <View>
            <Controller
              name="email"
              control={control}
              render={({field: {onChange, value}}) => (
                <>
                  <View style={styles.inputHeader}>
                    <Text style={styles.text_title}>Email Address*</Text>
                  </View>
                  <TextInput
                    textColor={isDarkMode ? '#fff' : '#000'}
                    outlineColor="transparent"
                    outlineStyle={{borderRadius: 10}}
                    style={{
                      backgroundColor: '#FFF1F1',
                      height: 64,
                      marginBottom: 5,
                    }}
                    placeholderTextColor={'#A9A9A9'}
                    placeholder="Email"
                    value={value}
                    onChangeText={onChange}
                    mode="outlined"
                    keyboardType="default"
                    autoCapitalize="none"
                    error={!!errors.email}
                  />
                </>
              )}
            />
            {errors.email && (
              <Text style={[styles.error]}>
                {errors.email.message as string}
              </Text>
            )}
          </View>
          {/* <Text style={styles.inputHeader}>Blood Group*</Text> */}
          <View style={styles.inputHeader}>
            <Text style={styles.text_title}>Blood Group*</Text>
          </View>
          <DropDownPicker
            placeholder="Select Blood Group"
            listMode="SCROLLVIEW"
            open={open}
            value={value}
            items={items}
            setValue={setValue}
            setOpen={setOpen}
            setItems={setItems}
            dropDownDirection="TOP"
            closeOnBackPressed
            style={styles.dropdown}
            textStyle={styles.text}
            placeholderStyle={styles.placeholder}
            dropDownContainerStyle={styles.dropDownContainer}
            ArrowDownIconComponent={({style}) => (
              <View style={[style, styles.icon]}>
                <Icon name="chevron-down" size={20} color="#888" />
              </View>
            )}
            ArrowUpIconComponent={({style}) => (
              <View style={[style, styles.icon]}>
                <Icon name="chevron-up" size={20} color="#888" />
              </View>
            )}
          />
        </View>
        <View>
          <DiseasePicker disease={disease} setDisease={setDisease} />
          {/* <Text style={styles.inputHeader}>Date of Birth*</Text> */}
          <View style={styles.inputHeader}>
            <Text style={styles.text_title}>Date of Birth*</Text>
          </View>

          <Button
            style={styles.dobPicker}
            buttonColor="00FFFFFF"
            labelStyle={{
              padding: 10,
              fontWeight: '800',
              fontFamily: Fonts.poppins,
              width: '100%',
              color: '#9C2A25',
            }}
            onPress={() => setDOB(true)}>
            <View style={styles.dobTextWrapper}>
              <Text style={styles.dobtext}>
                {date ? date.toDateString() : 'Date of Birth'}
              </Text>
              <View style={styles.iconcal}>
                <Icon name="calendar" size={20} color="#888" />
              </View>
            </View>
          </Button>
          <DatePicker
            modal
            mode="date"
            open={dob}
            date={new Date()}
            onConfirm={(selectedDate: Date) => {
              setDOB(false);
              setDate(normalizeBirthDate(selectedDate));
            }}
            onCancel={() => {
              setDOB(false);
            }}
          />
        </View>
        <View>
          <Controller
            name="height"
            control={control}
            render={({field: {onChange, value}}) => (
              <>
                <View style={styles.inputHeader}>
                  <Text style={styles.text_title}>Height (cm)*</Text>
                </View>
                <TextInput
                  textColor={isDarkMode ? '#fff' : '#000'}
                  outlineColor="transparent"
                  outlineStyle={{borderRadius: 10}}
                  style={{
                    backgroundColor: '#FFF1F1',
                    height: 64,
                    marginBottom: 5,
                  }}
                  placeholderTextColor={'#A9A9A9'}
                  placeholder="Height in centimeters"
                  value={value?.toString() || ''}
                  onChangeText={text => onChange(Number(text))}
                  mode="outlined"
                  keyboardType="number-pad"
                  error={!!errors.height}
                />
              </>
            )}
          />
          {errors.height && (
            <Text style={[styles.error]}>
              {errors.height.message as string}
            </Text>
          )}
        </View>

        <View>
          <Controller
            name="weight"
            control={control}
            render={({field: {onChange, value}}) => (
              <>
                <View style={styles.inputHeader}>
                  <Text style={styles.text_title}>Weight (kg)*</Text>
                </View>
                <TextInput
                  textColor={isDarkMode ? '#fff' : '#000'}
                  outlineColor="transparent"
                  outlineStyle={{borderRadius: 10}}
                  style={{
                    backgroundColor: '#FFF1F1',
                    height: 64,
                    marginBottom: 5,
                  }}
                  placeholderTextColor={'#A9A9A9'}
                  placeholder="Weight in kilograms"
                  value={value?.toString() || ''}
                  onChangeText={text => onChange(Number(text))}
                  mode="outlined"
                  keyboardType="number-pad"
                  error={!!errors.weight}
                />
              </>
            )}
          />
          {errors.weight && (
            <Text style={[styles.error]}>
              {errors.weight.message as string}
            </Text>
          )}
        </View>
        <View style={styles.bloodworkContainer}>
          <View style={styles.inputHeader}>
            <Text style={styles.inputHeader}>
              Upload Bloodwork Reports (Optional here)
            </Text>
          </View>
          <Text style={styles.bloodworkDescription}>CBC (PDF, max 20MB)</Text>

          <TouchableOpacity
            style={[styles.uploadButton, {backgroundColor: '#FFF1F1'}]}
            onPress={() => handleFilePick()}>
            <Icon
              name="file-upload-outline"
              size={25}
              color="#888"
              style={{marginRight: 10, height: 30}}
            />
            <Text style={styles.dobtext}>Select PDF Files</Text>
          </TouchableOpacity>

          {bloodworkFiles?.map((file, index) => (
            <View key={index} style={styles.fileItemContainer}>
              <Icon name="file-pdf-box" size={20} color="#9C2A25" />
              <Text
                style={styles.fileNameText}
                numberOfLines={1}
                ellipsizeMode="middle">
                {file.name}
              </Text>
              <TouchableOpacity
                style={styles.removeIcon}
                onPress={() => removeFile(index)}>
                <Icon name="close-circle-outline" size={20} color="#9C2A25" />
              </TouchableOpacity>
            </View>
          ))}
        </View>
        <Button
          onPress={handleSubmit(handleSignUp)}
          style={styles.btnStyle}
          disabled={loader}
          buttonColor="#9C2A25"
          labelStyle={{
            padding: 7,
            fontWeight: '800',
            fontFamily: Fonts.poppins,
            width: '100%',
            color: 'white',
          }}>
          {loader ? (
            <ActivityIndicator animating={true} color={'007BFF'} />
          ) : (
            <Text>Sign Up</Text>
          )}
        </Button>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
export default SignUpScreen;
