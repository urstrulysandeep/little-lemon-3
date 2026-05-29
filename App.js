import * as React from 'react';
import Onboarding from './Components/Onboarding';
import Profile from './Components/Profile';
import SplashScreen from './SplashScreen';
import Home from './Components/Home';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Stack = createNativeStackNavigator();

export default function App() {

  const[isLoading, setisLoading] = React.useState(true);
  const[isOnboardingCompleted, setisOnboardingCompleted] = React.useState(false);

  React.useEffect(() => {
    checkStorage();
  }, []);

  const checkStorage = async() =>{
    const value= await AsyncStorage.getItem('OnboardingComplete');
    if(value === 'true'){
      setisOnboardingCompleted(true)
    }
      setisLoading(false);
  };

  if(isLoading){
    return <SplashScreen />
  }
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {isOnboardingCompleted ? (
          <>
        <Stack.Screen 
        name='Home' 
        component={Home}/>
        <Stack.Screen 
        name='Profile'
        component={Profile}/>
        </>
        ) : (
          <Stack.Screen 
        name='Onboarding'
        component={Onboarding}/>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}