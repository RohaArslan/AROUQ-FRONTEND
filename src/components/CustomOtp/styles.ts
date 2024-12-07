import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../types/theme';

export const createStyles = (theme: CustomTheme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      gap: 20,
      alignItems: 'center',
      marginVertical: 20,
      justifyContent: 'center',
    },
    input: {
      width: 50,
      height: 50,
      borderWidth: 1,
      color: theme.colors.text,
      borderRadius: 8,
      textAlign: 'center',
      borderColor: theme.colors.primary,
      backgroundColor: '#FFF1F1',
    },
  });
