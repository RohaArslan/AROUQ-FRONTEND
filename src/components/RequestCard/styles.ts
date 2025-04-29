import {StyleSheet} from 'react-native';
import {CustomTheme} from '../../types/theme';
import { black } from 'react-native-paper/lib/typescript/styles/themes/v2/colors';

export const createStyle = (theme: CustomTheme) =>
  StyleSheet.create({
    card: {
      backgroundColor: '#FFF5F5',
      borderRadius: 15,
      padding: 15,
      margin: 10,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 5,
      elevation: 5,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding:5,
    },
    bloodType: {
      backgroundColor: '#9C2A25',
      padding: 15,
      borderRadius:99,
      minWidth: 40,
      alignItems: 'center',
      
    },

    iconTextRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    
    bloodText: {
      color: '#fff',
      fontWeight: 'bold',
      fontSize: 20,
    },
    hospitalText: {
      marginLeft: 5,
    
      fontSize: 14,
      color:'black',
      maxWidth: '75%', // 3/4 of card width
    },
    
    pints: {
      fontSize: 20,
      fontWeight: 'bold',
      marginHorizontal: 10,
    },
    drops: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: 'auto',
      
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 4,
      justifyContent: 'space-between',
    },
    text: {
      marginLeft: 5,
      flex: 1,
      fontSize: 14,
    },
    date: {
      fontSize: 14,
      color: 'gray',
    },
    distance: {
      fontSize: 14,
      color: 'gray',
    },
    severityContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 5,
    },
    severityText: {
      flex: 1,
      fontSize: 14,
    },
    severityBadge: {
      backgroundColor: '#FEC321',
      paddingHorizontal: 40,
      paddingVertical: 2,
      borderRadius: 5,
    },

    severityBadgeText: {
      color: '#fff',
      fontWeight: 'bold',
      fontSize: 12,
    },
    buttonContainer: {
      flexDirection: 'row',
      marginTop: 20,
    
      
    },
    chatButton: {
      flex: 1,
      padding: 10,
      borderRadius: 15,
      backgroundColor: '#fff',
      borderWidth: 1,
      borderColor: '#9C2A25',
      alignItems: 'center',
      marginRight: 20,
    },
    chatButtonText: {
      color: '#a8261c',
      fontWeight: 'bold',
    },
    referButton: {
      flex: 1,
      padding: 10,
      borderRadius: 15,
      backgroundColor: '#a8261c',
      alignItems: 'center',
    },
    cancelButton: {
      flex: 1,
      padding: 10,
      borderRadius: 5,
      backgroundColor: '#a8261c',
      alignItems: 'center',
    },
    cancelButtonContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 10,
    },
    cancelButton: {
      width: '91%', // Reduced width
      padding: 10,
      borderRadius: 5,
      backgroundColor: '#a8261c',
      alignItems: 'center',
    },
    editIconContainer: {
      marginLeft: 5,
      backgroundColor: '#fdeaea',
      padding: 8,
      borderRadius: 5,
  
    },
    completeButton: {
      flex: 1,
      padding: 10,
      borderRadius: 5,
      backgroundColor: '#4CAF50',
      alignItems: 'center',
    },
    expiredButtonText: {
      color: '#000',
      fontWeight: 'bold',
    },
    expiredButton: {
      flex: 1,
      padding: 10,
      borderRadius: 5,
      backgroundColor: '#FFD700',
      alignItems: 'center',
    },
    referButtonText: {
      color: '#fff',
      fontWeight: 'bold',
    },
  });
