import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './src/components/Home';
import SplashScreen from './src/components/SplashScreen';
import PothHole from './src/components/PothHole';
import { enableScreens } from 'react-native-screens';
import OverGrown from './src/components/OverGrown';
import Encrochment from './src/components/Encrochment';
import { RootStackParamList } from './types/navigation';
import TicketDetail from './src/components/TicketDetail';
import loadingContext from './src/context';
import { useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const Stack = createNativeStackNavigator<RootStackParamList>();

function App() {
  const [loading, setLoading] = useState(false);
  return (
    <loadingContext.Provider value={{ loading, setLoading }}>
      <GestureHandlerRootView>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
              headerStyle: { backgroundColor: '#0057D9' },
              headerTintColor: '#fff',
              headerTitleAlign: 'center',
              headerTitleStyle: { fontWeight: 'bold' },
              headerBackTitle: '',
              keyboardHandlingEnabled: false, // ✅ correct
            }}
          >
            <Stack.Screen
              name="Home"
              component={Home}
              options={{ title: 'Home' }}
            />
            <Stack.Screen
              name="SplashScreen"
              component={SplashScreen}
              options={{
                headerShown: false,
                title: '',
                headerBackVisible: false,
              }}
            />
            <Stack.Screen
              name="pothole"
              component={PothHole}
              options={{
                headerShown: false,
                title: '',
                headerBackVisible: false,
              }}
            />
            <Stack.Screen
              name="OverGrown"
              component={OverGrown}
              options={{
                headerShown: false,
                title: '',
                headerBackVisible: false,
              }}
            />
            <Stack.Screen
              name="encreachment"
              component={Encrochment}
              options={{
                headerShown: false,
                title: '',
                headerBackVisible: false,
              }}
            />
            <Stack.Screen
              name="ticketdetails"
              component={TicketDetail}
              options={{
                headerShown: false,
                title: '',
                headerBackVisible: false,
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </GestureHandlerRootView>
    </loadingContext.Provider>
  );
}
export default App;

const styles = StyleSheet.create({});
