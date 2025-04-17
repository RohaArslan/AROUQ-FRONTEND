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
    acceptCard: {
      backgroundColor: theme.colors.background,
      position: 'absolute',
      zIndex: 1000,
      bottom: 20,
      padding: 10,
      borderRadius: 10,
      display: 'flex',
      gap: 20,
      width: 'auto',
      left: 80,
    },
    reqName: {
      color: theme.colors.text,
      fontSize: 18,
      fontFamily: Fonts.poppinsBold,
    },
    distanceTitle: {
      color: theme.colors.text,
      fontSize: 18,
      fontWeight: '700',
    },
    cardContent: {
      display: 'flex',
      gap: 5,
      width: 200,
    },
    btnStyle: {
      display: 'flex',
      alignSelf: 'center',
      borderRadius: 10,
      boxShadow: '0px 10px 20px 0px #A9A9A9',
      width: 150,
    },
    distanceCount: {
      color: '#000',
      fontSize: 14,
      fontWeight: '500',
    },
  });
