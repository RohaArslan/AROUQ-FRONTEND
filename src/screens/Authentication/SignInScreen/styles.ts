import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../types/theme';
import Fonts from '../../../styles/font';

export const createStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    headerTextContainer: {
      color: theme.colors.text,
      marginTop: 70,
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
  });
