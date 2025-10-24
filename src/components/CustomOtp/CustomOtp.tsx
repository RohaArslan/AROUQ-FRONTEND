import React, {useState, useRef} from 'react';
import {View, TextInput} from 'react-native';
import {createStyles} from './styles';
import {useAppSelector} from '../../redux/store';
import {darkTheme, lightTheme} from '../../theme/theme';

interface CustomOTPInputProps {
  onChange: (otp: string) => void;
  onFinish?: (otp: string) => void;
}

const CustomOTPInput: React.FC<CustomOTPInputProps> = ({
  onChange,
  onFinish,
}) => {
  const [otp, setOtp] = useState<string[]>(['', '', '', '']);
  const otpInputs = useRef<TextInput[]>([]);
  const isDarkMode = useAppSelector(state => state.theme.isDarkMode);
  const styles = createStyles(isDarkMode ? darkTheme : lightTheme);

  const focusInput = (index: number) => {
    otpInputs.current[index]?.focus();
  };

  const handleInputChange = (text: string, index: number) => {
    if (isNaN(Number(text))) return;

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    onChange(newOtp.join(''));

    if (text !== '' && index < 3) {
      focusInput(index + 1);
    }

    if (newOtp.every(digit => digit !== '') && onFinish) {
      onFinish(newOtp.join(''));
    }
  };

  return (
    <View style={styles.container}>
      {otp.map((digit, index) => (
        <TextInput
          key={index}
          style={[styles.input, {fontSize: 18}]}
          keyboardType="numeric"
          maxLength={1}
          onChangeText={text => handleInputChange(text, index)}
          value={digit}
          ref={ref => (otpInputs.current[index] = ref as TextInput)}
        />
      ))}
    </View>
  );
};

export default CustomOTPInput;
