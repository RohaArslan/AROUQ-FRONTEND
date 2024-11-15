import React, {useState} from 'react';
import {Text, View} from 'react-native';
import CommonStyles from '../../../assets/CommonStyles';
import {useAppSelector} from '../../../redux/store';
import {darkTheme, lightTheme} from '../../../theme/theme';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {createStyle} from './styles';
import {useForm, Controller} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {z} from 'zod';
import {Button, TextInput} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import ErrorToast from '../../../components/ErrorToast';
import Fonts from '../../../styles/font';
import {Toast} from 'react-native-toast-notifications';

const formSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, 'Phone number is required')
    .max(11, 'Please enter a valid phone number')
    .min(11, 'Please enter a valid phone number'),
});

const ForgotPasswordScreen = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);

  const [loading, setLoading] = useState<boolean>();

  const navigation = useNavigation<StackNavigationProp<any>>();

  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const styles = createStyle(isDarkMode ? darkTheme : lightTheme);

  const commonStyle = CommonStyles(isDarkMode ? darkTheme : lightTheme);

  const handlePasswordReset = async (values: z.infer<typeof formSchema>) => {
    setLoading(true);
    try {
      console.log(values);
      navigation.navigate('ResetPasswordScreen', {
        phoneNumber: values.phoneNumber,
      });
      Toast.show('Otp has been sent!');
    } catch (err: any) {
      ErrorToast(err.message);
    } finally {
      setLoading(false);
      console.log(loading);
    }
  };

  return (
    <View style={[commonStyle.authContainer, {height: '100%'}]}>
      <Icon
        onPress={() => navigation.navigate('SignInScreen')}
        name="arrow-left"
        size={25}
        color={isDarkMode ? '#fff' : '#000'}
        style={styles.backArrow}
      />
      <View style={styles.forgotPassContainer}>
        <View>
          <Text style={styles.forgotPassText}>Forgot Password</Text>
          <Text style={styles.forgotPassDesc}>
            Enter your phone number and we will send you OTP code to reset your
            password
          </Text>
        </View>
        <View>
          <Controller
            name="phoneNumber"
            control={control}
            render={({field: {onChange, value}}) => (
              <TextInput
                outlineColor="transparent"
                outlineStyle={{borderRadius: 10}}
                style={{
                  backgroundColor: '#FFF1F1',
                  height: 64,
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
            )}
          />
          {errors.phoneNumber && (
            <Text style={[styles.error]}>
              {errors.phoneNumber.message as string}
            </Text>
          )}
        </View>
        <Button
          onPress={handleSubmit(handlePasswordReset)}
          style={styles.btnStyle}
          buttonColor="#9C2A25"
          labelStyle={{
            padding: 7,
            fontWeight: '800',
            fontFamily: Fonts.poppins,
            width: '100%',
            color: 'white',
          }}>
          <Text>Send OTP</Text>
        </Button>
      </View>
    </View>
  );
};

export default ForgotPasswordScreen;
