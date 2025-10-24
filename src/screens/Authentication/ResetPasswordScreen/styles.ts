import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../types/theme';
import Fonts from '../../../styles/font';
export const createStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    backArrow: {
      marginTop: 58,
      marginBottom: 20,
    },
    resetPassText: {
      color: theme.colors.text,
      fontFamily: Fonts.poppinsBold,
      fontSize: 30,
      marginBottom: 1,
    },
    resetPassDesc: {
      color: theme.colors.text,
      fontFamily: Fonts.poppins,
      fontSize: 16,
    },
    error: {
      textAlign: 'center',
      color: theme.colors.error,
    },
    resetPassContainer: {
      display: 'flex',
      justifyContent: 'space-around',
      textAlign: 'center',
      marginTop: 30,
    },
    resetOtpContainer: {
      display: 'flex',
      alignItems: 'center',
      flexDirection: 'column',
    },
    resetTextWrapper: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    phoneNumber: {
      color: theme.colors.text,
      fontFamily: Fonts.poppinsBold,
      fontSize: 16,
    },
    resetTimeText: {
      marginBottom: 21,
      color: '#808080',
      fontFamily: Fonts.poppins,
      fontSize: 16,
    },
    resendText: {
      color: theme.colors.text,
      fontFamily: Fonts.poppins,
      fontSize: 16,
    },
    resendtimer: {
      color: '#9C2A25',
      fontFamily: Fonts.poppins,
      fontSize: 16,
    },
    inputHeader: {
      color: theme.colors.text,
      fontFamily: Fonts.poppins,
      paddingBottom: 4,
      fontSize: 16,
    },
    resend: {
      color: theme.colors.primary,
      fontFamily: Fonts.poppins,
      fontSize: 16,
    },
    btnStyle: {
      borderRadius: 10,
      marginBottom: 50,
      marginTop: 112,
      boxShadow: '0px 10px 20px 0px #A9A9A9',
    },
  });
