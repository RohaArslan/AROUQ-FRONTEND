import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../types/theme';
import Fonts from '../../../styles/font';

const styles = (theme: CustomTheme) =>
  StyleSheet.create({
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      borderBottomColor: '#000',
      borderBottomWidth: 1,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 15,
      paddingTop: 25,
      paddingBottom: 20,
    },
    headerText: {
      fontFamily: Fonts.poppinsBold,
      fontSize: 20,
    },
    reqDetailWrapper: {
      marginTop: 25,
      display: 'flex',
      alignItems: 'center',
    },
    bloodGroupWrapper: {
      backgroundColor: '#9C2A25',
      padding: 15,

      borderRadius: 999,
    },
    bloodGroup: {
      color: '#fff',
      fontSize: 24,
      fontFamily: Fonts.poppinsSemiBold,
    },
    timeLeft: {
      marginTop: 8,
      fontFamily: Fonts.poppinsBold,
      fontSize: 14,
    },
    reqInfoWrapper: {
      marginBottom: 20,
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    iconWrapper: {
      backgroundColor: '#F9FDFB',
      borderWidth: 0.5,
      borderColor: '#000',
      borderRadius: 999,
      width: 'auto',
      padding: 4,
    },
    infoWrapper: {
      display: 'flex',
      flexDirection: 'row',
      gap: 5,
      alignItems: 'center',
    },
    hospitalName: {
      width: 150,
    },
    bloodIcon: {
      display: 'flex',
      flexDirection: 'row',
    },
    pageFormat: {
      marginTop: 40,
      marginHorizontal: 40,
    },
    creator: {
      marginTop: 40,
    },
    buttonContainer: {
      display: 'flex',
      marginTop: 30,
      gap: 10,
    },
    getDirection: {
      padding: 10,
      borderRadius: 5,
      backgroundColor: '#fff',
      borderWidth: 1,
      borderColor: '#000',
      alignItems: 'center',
      marginRight: 5,
      width: 'auto',
    },
    getDirectionText: {
      color: '#000',
      fontWeight: 'bold',
    },
    referButton: {
      padding: 10,
      borderRadius: 5,
      backgroundColor: '#44BB62',
      alignItems: 'center',
    },
    referButtonText: {
      color: '#fff',
      fontWeight: 'bold',
    },
  });

export default styles;
