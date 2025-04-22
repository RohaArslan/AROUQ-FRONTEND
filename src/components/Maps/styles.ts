import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../types/theme';
import Fonts from '../../styles/font';

export const createStyles = (theme: CustomTheme) =>
  StyleSheet.create({
    container: {
      ...StyleSheet.absoluteFillObject,
      // height: 640,
      width: 500,
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    loader: {
      height: '100%',
    },
    map: {
      ...StyleSheet.absoluteFillObject,
    },
    distanceContainer: {
      backgroundColor: theme.colors.background,
      position: 'absolute',
      zIndex: 1000,
      top: 20,
      left: 10,
      padding: 10,
      borderRadius: 10,
    },

    distanceTitle: {
      color: theme.colors.text,
      fontSize: 18,
      fontWeight: '700',
    },

    distanceCount: {
      color: '#000',
      fontSize: 14,
      fontWeight: '500',
    },
  });
