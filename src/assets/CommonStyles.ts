import {StyleSheet} from 'react-native';
import {CustomTheme} from '../types/theme';

const CommonStyles = (theme: CustomTheme) =>
  StyleSheet.create({
    authContainer: {
      flex: 1,
      padding: 16,
      backgroundColor: theme.colors.background,
    },
  });

export default CommonStyles;
