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
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  modalBox: {
    width: '85%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#cc0033',
  },
  modalText: {
    fontSize: 15,
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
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
