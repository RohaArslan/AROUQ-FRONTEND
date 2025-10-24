import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../types/theme';
import Fonts from '../../../styles/font';
export const createStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    backArrow: {
      marginTop: 58,
      marginBottom: 20,
    },
    newPassText: {
      color: theme.colors.text,
      fontFamily: Fonts.poppinsBold,
      fontSize: 30,
      marginBottom: 12,
    },
    newPassDesc: {
      color: theme.colors.text,
      fontFamily: Fonts.poppins,
      fontSize: 16,
    },
    newPassTextWrapper: {
      marginBottom: 78,
    },
    error: {
      color: theme.colors.error,
    },
    newPassContainer: {
      marginTop: 60,
      display: 'flex',
      justifyContent: 'space-between',
    },
    inputHeader: {
      color: theme.colors.text,
      fontFamily: Fonts.poppins,
      paddingBottom: 4,
      fontSize: 16,
    },
    btnStyle: {
      marginTop: 137,
      borderRadius: 10,
      marginBottom: 50,
      boxShadow: '0px 10px 20px 0px #A9A9A9',
    },
  });
