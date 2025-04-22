import {StyleSheet} from 'react-native';
import Fonts from '../../../styles/font';

const styles = StyleSheet.create({
  trackingHeader: {
    padding: 20,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    fontFamily: Fonts.poppinsBold,
    fontSize: 20,
  },
});

export default styles;
