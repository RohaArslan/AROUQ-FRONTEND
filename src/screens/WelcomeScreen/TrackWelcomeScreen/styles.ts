import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../types/theme';
import Fonts from '../../../styles/font';

export const styles = (theme: CustomTheme) =>
  StyleSheet.create({
    Container: {
      flex: 1,
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 30,
      flexDirection: 'column',
      display: 'flex',
      backgroundColor: theme.colors.background,
    },

    title: {
      fontSize: 30,
      paddingHorizontal: 20,
      color: theme.colors.text,
      fontFamily: Fonts.poppinsBold,
    },
    description: {
      fontSize: 16,
      fontWeight: 500,
      textAlign: 'center',
      paddingHorizontal: 15,
      color: theme.colors.text,
      fontFamily: Fonts.poppins,
    },
    skipText: {
      textAlign: 'right',
      width: '100%',
      marginTop: 30,
      paddingRight: 10,
      fontSize: 16,
      cursor: 'pointer',
      color: theme.colors.text,
      fontFamily: Fonts.poppins,
    },
    btnStyle: {
      width: '90%',
      borderRadius: 8,
      boxShadow: '0px 10px 20px 0px #CBD6FF',
    },
    textContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
