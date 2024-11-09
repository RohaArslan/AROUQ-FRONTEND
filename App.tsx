import AppNavigator from './src/navigations/AppNavigator';
import {ToastProvider} from 'react-native-toast-notifications';

function App() {
  return (
    <ToastProvider>
      <AppNavigator />
    </ToastProvider>
  );
}

export default App;
