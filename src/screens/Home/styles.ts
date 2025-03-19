import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../types/theme';
import Fonts from '../../styles/font';

export const createStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    homeWrapper: {
      padding: 30,
    },
    companyName: {
      color: theme.colors.primary,
      fontSize: 30,
      fontFamily: Fonts.poppinsBold,
    },
    homeHeader: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    iconContainer: {
      flexDirection: 'row',
      gap: 15, // Space between icons
    },
    notificationIcon: {
      marginLeft: 10, // Adjust spacing if needed
    },
  });
