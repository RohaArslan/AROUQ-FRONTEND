import React from 'react';
import {Text, View} from 'react-native';
import CommonStyles from '../../../assets/CommonStyles';
import {useAppSelector} from '../../../redux/store';
import {darkTheme, lightTheme} from '../../../theme/theme';
import {createStyle} from './styles';
import {useForm, Controller} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {z} from 'zod';
import {Button, TextInput} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import Fonts from '../../../styles/font';

const formSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, 'Phone number is required')
    .max(11, 'Please enter a valid phone number')
    .min(11, 'Please enter a valid phone number'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
});

const SignInScreen = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const commonStyle = CommonStyles(isDarkMode ? darkTheme : lightTheme);
  const style = createStyle(isDarkMode ? darkTheme : lightTheme);
  const navigation = useNavigation<StackNavigationProp<any>>();

  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const handleSignIn = async (values: {
    phoneNumber: string;
    password: string;
  }) => {
    console.log(values);
  };

  return (
    <View style={commonStyle.authContainer}>
      <View style={style.headerTextContainer}>
        <Text style={style.headerText}>
          Welcome to <Text style={style.companyName}>Arouq!</Text>
        </Text>
        <Text style={style.headerDescription}>
          Enter your phone number and password to login
        </Text>
      </View>
      <View style={style.inputWrapper}>
        <View style={style.input}>
          <Controller
            name="phoneNumber"
            control={control}
            render={({field: {onChange, value}}) => (
              <>
                <Text style={style.inputHeader}>Phone Number</Text>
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
              </>
            )}
          />
          {errors.phoneNumber && (
            <Text style={[style.error]}>
              {errors.phoneNumber.message as string}
            </Text>
          )}
        </View>
        <View style={style.input}>
          <Controller
            name="password"
            control={control}
            render={({field: {onChange, value}}) => (
              <>
                <Text style={style.inputHeader}>Password</Text>

                <TextInput
                  secureTextEntry
                  outlineColor="transparent"
                  outlineStyle={{borderRadius: 10}}
                  style={{
                    backgroundColor: '#FFF1F1',
                    height: 64,
                  }}
                  placeholderTextColor={'#A9A9A9'}
                  placeholder="Password"
                  value={value}
                  onChangeText={onChange}
                  mode="outlined"
                  keyboardType="default"
                  autoCapitalize="none"
                  error={!!errors.password}
                />
              </>
            )}
          />
          {errors.password && (
            <Text style={[style.error]}>
              {errors.password.message as string}
            </Text>
          )}
          <Text
            onPress={() => navigation.navigate('ForgotPasswordScreen')}
            style={style.forgotPassText}>
            Forgot Password?
          </Text>
        </View>
      </View>
      <Button
        onPress={handleSubmit(handleSignIn)}
        style={style.btnStyle}
        buttonColor="#9C2A25"
        labelStyle={{
          padding: 7,
          fontWeight: '800',
          fontFamily: Fonts.poppins,
          width: '100%',
          color: 'white',
        }}>
        <Text>Sign in</Text>
      </Button>
      <Text style={style.noAccountText}>
        Don't have an account?{' '}
        <Text
          onPress={() => navigation.navigate('SignUpScreen')}
          style={style.signUpText}>
          Sign up
        </Text>
      </Text>
    </View>
  );
};

export default SignInScreen;
