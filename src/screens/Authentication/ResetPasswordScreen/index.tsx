import React, {useState} from 'react';
import {Text, View} from 'react-native';
import CommonStyles from '../../../assets/CommonStyles';
import {useAppSelector} from '../../../redux/store';
import {darkTheme, lightTheme} from '../../../theme/theme';
import {createStyle} from './styles';
import {useForm, Controller} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {z} from 'zod';
import {Button} from 'react-native-paper';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import ErrorToast from '../../../components/ErrorToast';
import Fonts from '../../../styles/font';
import {Toast} from 'react-native-toast-notifications';
import CustomOTPInput from '../../../components/CustomOtp/CustomOtp';
import VerifyOtp from '../../../services/auth/verifyOtp';

type VerificationType = {
  params: {
    email: string;
  };
};

const formSchema = z.object({
  otp: z.string().min(4, 'Please enter valid otp'),
});

const ResetPasswordScreen = () => {
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);

  const [loading, setLoading] = useState<boolean>();

  const route = useRoute<RouteProp<VerificationType>>();
  const email = route.params?.email;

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
      const data = {email, otp: values.otp};
      const resp = await VerifyOtp(data);
      console.log(resp);
      navigation.navigate('NewPasswordScreen', {
        email,
      });
      Toast.show('Otp verified successfully!');
      console.log(values);
    } catch (err: any) {
      ErrorToast('Invalid otp');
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
            <Text style={styles.phoneNumber}>{email}</Text>
          </Text>
        </View>
        <View style={{marginBottom: 34, marginTop: 54}}>
          <Controller
            name="otp"
            control={control}
            render={({field: {onChange}}) => (
              <CustomOTPInput onChange={onChange} />
            )}
          />
          {errors.otp && (
            <Text style={[styles.error]}>{errors.otp.message as string}</Text>
          )}
        </View>
        {/* <View style={styles.resetTextWrapper}>
          <Text style={styles.resetTimeText}>Resend code in 04:24</Text>
          <Text style={styles.resendText}>
            Didn’t receive the code? <Text style={styles.resend}>Resend</Text>
          </Text>
        </View> */}
        <Button
          onPress={handleSubmit(handleVerifyOtp)}
          style={styles.btnStyle}
          disabled={loading}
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
