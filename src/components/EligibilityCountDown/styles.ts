import {StyleSheet} from 'react-native';
import Fonts from '../../styles/font';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  progressWrapper: {
    width: 150,
    height: 150,
    borderRadius: 75,
    alignItems: 'center',
    justifyContent: 'center',
    display: 'flex',
  },

  innerCircle: {
    width: 125,
    height: 125,
    borderRadius: 60,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowRadius: 4,
  },
  text: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
  },
  daysInfo: {
    display: 'flex',
    alignItems: 'center',
    marginTop: 30,

    justifyContent: 'center',
  },
  remainingDaysInfo: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayPassed: {
    fontFamily: Fonts.poppinsMedium,
    color: '#9C2A25',
    fontSize: 32,
  },
  remainingDays: {
    fontFamily: Fonts.poppinsMedium,
    color: '#000',
    fontSize: 24,
  },
  nextDonation: {
    fontFamily: Fonts.poppinsMedium,
    fontSize: 14,
    lineHeight: 40,
  },
  nextDonationDate: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: '#9C2A25',
    display: 'flex',
    alignSelf: 'center',
    marginTop: 50,
  },
  nextDonationDateText: {
    color: 'white',
    fontSize: 16,
    fontFamily: Fonts.poppinsBold,
  },
});

export default styles;
