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
import forgotPassword from '../../../services/auth/forgotPassword';

const formSchema = z.object({
  email: z.string().email('Enter a valid email'),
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
      const resp = await forgotPassword(values.email);
      console.log({resp});
      navigation.navigate('ResetPasswordScreen', {
        email: values.email,
      });
      Toast.show('Otp has been sent!');
    } catch (err: any) {
      ErrorToast('Email not found');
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
            name="email"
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
                placeholder="Email"
                value={value}
                textColor={isDarkMode ? '#fff' : '#000'}
                onChangeText={onChange}
                mode="outlined"
                keyboardType="default"
                autoCapitalize="none"
                error={!!errors.email}
              />
            )}
          />
          {errors.email && (
            <Text style={[styles.error]}>{errors.email.message as string}</Text>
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
