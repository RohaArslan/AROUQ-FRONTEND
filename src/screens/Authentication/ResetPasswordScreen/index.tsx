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

type VerificationType = {
  params: {
    phoneNumber: string;
  };
};

const formSchema = z.object({
  phoneNumber: z.string().optional(),
  // .min(1, 'Phone number is required')
  // .max(11, 'Please enter a valid phone number')
  // .min(11, 'Please enter a valid phone number'),
});

const ResetPasswordScreen = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);

  const [loading, setLoading] = useState<boolean>();

  const route = useRoute<RouteProp<VerificationType>>();
  const phoneNumber = route.params?.phoneNumber;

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

  const handleVerifyOtp = async (values: z.infer<typeof formSchema>) => {
    setLoading(true);
    try {
      navigation.navigate('NewPasswordScreen');
      Toast.show('Otp verified successfully!');
      console.log(values);
    } catch (err: any) {
      ErrorToast(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[commonStyle.authContainer, {height: '100%'}]}>
      <View style={styles.resetPassContainer}>
        <View>
          <Text style={styles.resetPassText}>Enter Reset Code</Text>
          <Text style={styles.resetPassDesc}>
            Please enter reset code we sent to{'\n'}
            <Text style={styles.phoneNumber}>{phoneNumber}</Text>
          </Text>
        </View>
        <View style={{marginBottom: 34, marginTop: 54}}>
          <Controller
            name="phoneNumber"
            control={control}
            render={({field: {onChange, value}}) => (
              // <TextInput
              //   outlineColor="transparent"
              //   outlineStyle={{borderRadius: 10}}
              //   style={{
              //     backgroundColor: '#FFF1F1',
              //     height: 64,
              //   }}
              //   placeholderTextColor={'#A9A9A9'}
              //   placeholder="Phone Number"
              //   value={value}
              //   onChangeText={onChange}
              //   mode="outlined"
              //   keyboardType="number-pad"
              //   autoCapitalize="none"
              //   maxLength={11}
              //   error={!!errors.phoneNumber}
              // />
              <Text>Insert OTP input here</Text>
            )}
          />
          {errors.phoneNumber && (
            <Text style={[styles.error]}>
              {errors.phoneNumber.message as string}
            </Text>
          )}
        </View>
        <View style={styles.resetTextWrapper}>
          <Text style={styles.resetTimeText}>Resend code in 04:24</Text>
          <Text style={styles.resendText}>
            Didn’t receive the code? <Text style={styles.resend}>Resend</Text>
          </Text>
        </View>
        <Button
          onPress={handleSubmit(handleVerifyOtp)}
          style={styles.btnStyle}
          buttonColor="#9C2A25"
          labelStyle={{
            padding: 7,
            fontWeight: '800',
            fontFamily: Fonts.poppins,
            width: '100%',
            color: 'white',
          }}>
          <Text>Verify</Text>
        </Button>
      </View>
    </View>
  );
};

export default ResetPasswordScreen;
