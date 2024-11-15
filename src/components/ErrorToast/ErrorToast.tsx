import {Toast} from 'react-native-toast-notifications';
import {styles} from './styles';

const ErrorToast = (
  message: string,
  placement?: 'top' | 'bottom' | 'center' | undefined,
) => {
  Toast.show(message, {
    type: 'normal',
    normalColor: '#FFF4F3',
    placement: placement ? placement : 'top',
    animationType: 'zoom-in',
    textStyle: [styles.message, {fontSize: 14}],
  });
};

export default ErrorToast;
