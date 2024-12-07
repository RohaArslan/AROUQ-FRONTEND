import AppNavigator from './src/navigations/AppNavigator';
import {ToastProvider} from 'react-native-toast-notifications';
import {ReduxProvider} from './src/redux/provider';
import {PaperProvider, ThemeProvider} from 'react-native-paper';

function App() {
  return (
    <ReduxProvider>
      <ThemeProvider>
        <ToastProvider>
          <PaperProvider>
            <AppNavigator />
          </PaperProvider>
        </ToastProvider>
      </ThemeProvider>
    </ReduxProvider>
  );
}

export default App;
