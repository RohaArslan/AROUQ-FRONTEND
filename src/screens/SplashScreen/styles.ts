import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../types/theme';
import Fonts from '../../styles/font';

export const styles = (theme: CustomTheme) =>
  StyleSheet.create({
    Container: {
      backgroundColor: theme.colors.background,
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    logoStyle: {
      height: 50,
      width: 232,
    },
    title: {
      fontSize: 50,
      color: '#9C2A25',
      fontWeight: 800,
      fontFamily: Fonts.poppins,
    },
  });
