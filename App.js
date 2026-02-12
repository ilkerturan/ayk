import 'react-native-gesture-handler';
import { useEffect, useState } from 'react';
import IntroStack from './navigation/IntroStack';
import HomeDrawer from './navigation/HomeDrawer';
import { auth } from './config/firebaseConfig';
import { NavigationContainer } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
const App = () => {
  const [authState, setAuthState] = useState(false)
  useEffect(() => {
    const fetchData = () => {
      auth.onAuthStateChanged((u) => {
        if (u) {
          setAuthState(true)
        }
      })
    };
    fetchData();
  }, []);

  return <NavigationContainer>{authState ? <HomeDrawer /> : <IntroStack />}<Toast ref={(ref) => Toast.setRef(ref)} /></NavigationContainer>
};




export default App;
