import React, {useState} from 'react';
import {Text, View} from 'react-native';
import CommonStyles from '../../../assets/CommonStyles';
import {useAppSelector} from '../../../redux/store';
import {darkTheme, lightTheme} from '../../../theme/theme';
import {createStyle} from './styles';
import {useForm, Controller} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {z} from 'zod';
import {Button, TextInput} from 'react-native-paper';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import ErrorToast from '../../../components/ErrorToast';
import Fonts from '../../../styles/font';
import {Toast} from 'react-native-toast-notifications';
import ResetPassword from '../../../services/auth/resetPassword';

type VerificationType = {
  params: {
    email: string;
  };
};

const formSchema = z.object({
  password: z.string().min(8, 'Password must be at least 8 characters long'),

  resetPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters long'),
});

const NewPasswordScreen = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);

  const [loading, setLoading] = useState<boolean>();
  const route = useRoute<RouteProp<VerificationType>>();

  const email = route.params?.email;
  const [showPassword, setShowPassword] = useState(false);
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

  const handleSetNewPassword = async (values: z.infer<typeof formSchema>) => {
    setLoading(true);
    try {
      if (values.password !== values.resetPassword) {
        ErrorToast('Both passwords must be same.');
        return;
      }
      await ResetPassword({
        email,
        newPassword: values.password,
        confirmPassword: values.resetPassword,
      });
      Toast.show('Password Reset Successfully', {
        normalColor: '#6DC276',
      });
      navigation.push('SignInScreen');
    } catch (err: any) {
      ErrorToast(err.message);
    } finally {
      setLoading(false);
      console.log(loading);
    }
  };

  return (
    <View style={[commonStyle.authContainer, {height: '100%'}]}>
      <View style={styles.newPassContainer}>
        <View style={styles.newPassTextWrapper}>
          <Text style={styles.newPassText}>Reset Password</Text>
          <Text style={styles.newPassDesc}>
            Enter your new password and login again
          </Text>
        </View>
        <View style={{marginBottom: 33}}>
          <Controller
            name="password"
            control={control}
            render={({field: {onChange, value}}) => (
              <TextInput
                textColor={isDarkMode ? '#fff' : '#000'}
                outlineColor="transparent"
                outlineStyle={{borderRadius: 10}}
                style={{
                  backgroundColor: '#FFF1F1',
                  height: 64,
                }}
                placeholderTextColor={'#A9A9A9'}
                placeholder="New Password"
                value={value}
                onChangeText={onChange}
                mode="outlined"
                keyboardType="default"
                // secureTextEntry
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
            name="resetPassword"
            control={control}
            render={({field: {onChange, value}}) => (
              <TextInput
                textColor={isDarkMode ? '#fff' : '#000'}
                outlineColor="transparent"
                outlineStyle={{borderRadius: 10}}
                style={{
                  backgroundColor: '#FFF1F1',
                  height: 64,
                }}
                placeholderTextColor={'#A9A9A9'}
                placeholder="Confirm New Password"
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
                error={!!errors.resetPassword}
              />
            )}
          />
          {errors.resetPassword && (
            <Text style={[styles.error]}>
              {errors.resetPassword.message as string}
            </Text>
          )}
        </View>
        <Button
          onPress={handleSubmit(handleSetNewPassword)}
          style={styles.btnStyle}
          buttonColor="#9C2A25"
          labelStyle={{
            padding: 7,
            fontWeight: '800',
            fontFamily: Fonts.poppins,
            width: '100%',
            color: 'white',
          }}>
          <Text>Confirm</Text>
        </Button>
      </View>
    </View>
  );
};

export default NewPasswordScreen;
