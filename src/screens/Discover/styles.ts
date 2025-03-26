import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../types/theme';
import Fonts from '../../styles/font';

export const createStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    homeWrapper: {
      padding: 30,
      backgroundColor: '#fff',
    },
    companyName: {
      color: theme.colors.text,
      fontSize: 30,
      fontFamily: Fonts.poppinsBold,
    },
    homeHeader: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
