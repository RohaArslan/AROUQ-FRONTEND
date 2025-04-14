import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../types/theme';

export const createStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    homeWrapper: {
      padding: 30,
      display: 'flex',
      flex: 1,
    },
  });
