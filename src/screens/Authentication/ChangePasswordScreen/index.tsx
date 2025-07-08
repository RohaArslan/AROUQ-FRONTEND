import React, {useState} from 'react';
import {View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import CommonStyles from '../../../assets/CommonStyles';
import {useAppSelector} from '../../../redux/store';
import {darkTheme, lightTheme} from '../../../theme/theme';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {Text} from 'react-native-gesture-handler';
import {Controller, useForm} from 'react-hook-form';
import {Button, TextInput} from 'react-native-paper';
import {zodResolver} from '@hookform/resolvers/zod';
import {z} from 'zod';
import Fonts from '../../../styles/font';
import {createStyle} from './styles';
import ChangePasswordService from '../../../services/auth/changePassword';
import ErrorToast from '../../../components/ErrorToast';
import {Toast} from 'react-native-toast-notifications';

const formSchema = z.object({
  oldPassword: z.string().min(8, 'Password must be at least 8 characters long'),
  newPassword: z.string().min(8, 'Password must be at least 8 characters long'),
  confirmPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters long'),
});

const ChangePassword = () => {
  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const commonStyle = CommonStyles(isDarkMode ? darkTheme : lightTheme);
  const navigation = useNavigation<StackNavigationProp<any>>();
  const styles = createStyle(isDarkMode ? darkTheme : lightTheme);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChangePassword = async (values: z.infer<typeof formSchema>) => {
    try {
      const data = {
        oldPassword: values.oldPassword,
        newPassword: values.newPassword,
      };
      if (values.newPassword !== values.confirmPassword) {
        Toast.show('Both password must be same');
        return;
      }
      await ChangePasswordService(data);
      Toast.show('Password Changed Successfully');
      navigation.navigate('ProfileScreen');
    } catch (error: any) {
      ErrorToast(error.message);
    }
  };

  return (
    <View style={[commonStyle.authContainer, {height: '100%'}]}>
      <Icon
        onPress={() => navigation.goBack()}
        name="chevron-left"
        size={25}
        color={isDarkMode ? '#fff' : '#000'}
        style={styles.backArrow}
      />

      <View style={styles.forgotPassContainer}>
        <View>
          <Text style={styles.forgotPassText}>Change Password</Text>
        </View>
        <View style={{display: 'flex', gap: 50}}>
          <View>
            <Controller
              name="oldPassword"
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
                  placeholder="Old Password"
                  value={value}
                  textColor={isDarkMode ? '#fff' : '#000'}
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
                  error={!!errors.oldPassword}
                />
              )}
            />
            {errors.oldPassword && (
              <Text style={[styles.error]}>
                {errors.oldPassword.message as string}
              </Text>
            )}
          </View>
          <View>
            <Controller
              name="newPassword"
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
                  placeholder="New Password"
                  value={value}
                  textColor={isDarkMode ? '#fff' : '#000'}
                  onChangeText={onChange}
                  mode="outlined"
                  keyboardType="default"
                  autoCapitalize="none"
                  secureTextEntry={!showNewPassword}
                  right={
                    <TextInput.Icon
                      icon={showNewPassword ? 'eye-off-outline' : 'eye'}
                      onPress={() => setShowNewPassword(!showNewPassword)}
                      size={25}
                      color={isDarkMode ? '#fff' : '#000'}
                    />
                  }
                  error={!!errors.newPassword}
                />
              )}
            />
            {errors.newPassword && (
              <Text style={[styles.error]}>
                {errors.newPassword.message as string}
              </Text>
            )}
          </View>
          <View style={{marginBottom: 40}}>
            <Controller
              name="confirmPassword"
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
                  placeholder="Confirm Password"
                  value={value}
                  textColor={isDarkMode ? '#fff' : '#000'}
                  onChangeText={onChange}
                  mode="outlined"
                  keyboardType="default"
                  autoCapitalize="none"
                  secureTextEntry={!showConfirmPassword}
                  right={
                    <TextInput.Icon
                      icon={showConfirmPassword ? 'eye-off-outline' : 'eye'}
                      onPress={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      size={25}
                      color={isDarkMode ? '#fff' : '#000'}
                    />
                  }
                  error={!!errors.confirmPassword}
                />
              )}
            />
            {errors.confirmPassword && (
              <Text style={[styles.error]}>
                {errors.confirmPassword.message as string}
              </Text>
            )}
          </View>
        </View>
        <Button
          style={styles.btnStyle}
          onPress={handleSubmit(handleChangePassword)}
          buttonColor="#9C2A25"
          labelStyle={{
            padding: 7,
            fontWeight: '800',
            fontFamily: Fonts.poppins,
            width: '100%',
            color: 'white',
          }}>
          <Text>Submit</Text>
        </Button>
      </View>
    </View>
  );
};

export default ChangePassword;
