import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../types/theme';
import Fonts from '../../../styles/font';

export const createStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    headerTextContainer: {
      color: theme.colors.text,
      marginVertical: 70,
    },
    headerText: {
      fontSize: 30,
      fontFamily: Fonts.poppinsBold,
      color: theme.colors.text,
    },
    companyName: {
      color: theme.colors.primary,
    },
    headerDescription: {
      fontSize: 16,
      fontFamily: Fonts.poppins,
      color: theme.colors.text,
      letterSpacing: 0,
    },
    error: {
      color: theme.colors.error,
    },
    input: {
      marginBottom: 20,
    },
    inputHeader: {
      color: theme.colors.text,
      fontFamily: Fonts.poppins,
      paddingBottom: 4,
      fontSize: 16,
    },
    forgotPassText: {
      textAlign: 'right',
      color: theme.colors.text,
      fontFamily: Fonts.poppins,
      fontSize: 16,
    },
    inputWrapper: {
      marginBottom: 40,
    },
    btnStyle: {
      borderRadius: 10,
      marginBottom: 50,
      boxShadow: '0px 10px 20px 0px #A9A9A9',
    },

    noAccountText: {
      textAlign: 'center',
      color: theme.colors.text,
      fontFamily: Fonts.poppins,
      fontSize: 16,
    },
    signUpText: {
      color: theme.colors.primary,
    },
  });
