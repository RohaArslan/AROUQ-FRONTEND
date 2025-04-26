import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../types/theme';
import Fonts from '../../../styles/font';

export const createStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    backArrow: {
      marginTop: 10,
      marginBottom: 20,
    },
    forgotPassText: {
      color: theme.colors.text,
      fontFamily: Fonts.poppinsBold,
      fontSize: 30,
      marginBottom: 12,
    },
    forgotPassDesc: {
      color: theme.colors.text,
      fontFamily: Fonts.poppins,
      fontSize: 16,
    },
    error: {
      color: theme.colors.error,
    },
    forgotPassContainer: {
      display: 'flex',
      justifyContent: 'space-between',
      height: '71%',
    },
    inputHeader: {
      color: theme.colors.text,
      fontFamily: Fonts.poppins,
      paddingBottom: 4,
      fontSize: 16,
    },
    editReqText: {
      color: theme.colors.text,
      fontFamily: Fonts.poppins,
      paddingBottom: 0,
      marginBottom: 0,
      fontSize: 18,
    },
    btnStyle: {
      borderRadius: 10,
      marginBottom: 50,
      boxShadow: '0px 10px 20px 0px #A9A9A9',
    },
  });
