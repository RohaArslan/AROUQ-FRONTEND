import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../../types/theme';
import Fonts from '../../../styles/font';

const styles = (theme: CustomTheme) =>
  StyleSheet.create({
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center', 
      borderBottomColor: '#000',
      borderBottomWidth: 0.5,
      flexDirection: 'row',
      paddingHorizontal: 15,
      paddingTop: 25,
      paddingBottom: 10,
    },
    headerText: {
      fontFamily: Fonts.poppinsSemiBold,
      fontSize: 30,
      textAlign: 'center', 
    },

    reqDetailWrapper: {
      marginTop: 40,
      display: 'flex',
      alignItems: 'center',
    },
    bloodGroupWrapper: {
      width: 100,
      height: 100,
      backgroundColor: '#8B0000', // Dark Red color for the middle button
      borderRadius: 99,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 4},
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 8,
    },

    bloodGroup: {
      color: '#fff',
      fontSize: 34,
      fontFamily: Fonts.poppinsSemiBold,
      textAlign: 'center',
    },
    timeLeft: {
      marginTop: 8,
      fontFamily: Fonts.poppinsBold,
      fontSize: 20,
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
      textAlign: 'right',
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
      borderRadius: 25,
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
      borderRadius: 25,
      backgroundColor: '#44BB62',
      alignItems: 'center',
    },
    referButtonText: {
      color: '#fff',
      fontWeight: 'bold',
    },
    infoGroupWrapper: {
      padding: 15,
      backgroundColor: 'white',
      borderRadius: 10,
      marginBottom: 20,
      shadowColor: 'black',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 3.84,
      elevation: 5, // Android shadow
    },
    
    
  });

export default styles;
