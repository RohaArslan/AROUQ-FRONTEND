import {StyleSheet} from 'react-native';
import Fonts from '../../styles/font';

const styles = StyleSheet.create({
  donorRequestHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  donorInfo: {
    flex: 1,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    width: '100%',
    gap: 8, // if your RN version supports it
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#cc0033',
    borderRadius: 8,
  },
  confirmButton: {
    flex: 1,
    backgroundColor: '#9C2A25',
    borderRadius: 8,
  },
  buttonLabel: {
    paddingVertical: 10,
    fontWeight: '800',
    fontSize: 14,
    color: 'white',
    textAlign: 'center',
  },

  donorInfoTitle: {
    fontSize: 16,
    fontFamily: Fonts.poppinsBold,
    marginBottom: 8,
  },
  donorInfoText: {
    fontSize: 14,
    marginBottom: 4,
  },
  label: {
    fontFamily: Fonts.poppinsBold,
  },
  badgeContainer: {
    alignItems: 'center',
    marginLeft: 12,
  },
  badgeImage: {
    width: 60,
    height: 60,
  },
  badgeText: {
    marginTop: 4,
    fontSize: 12,
    color: '#555',
    textAlign: 'center',
  },
});

export default styles;
