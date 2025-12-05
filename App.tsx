import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from './LoginScreen';
import HomeScreen from './HomeScreen';
import { getUserData } from './storage'; 

const Stack = createStackNavigator();

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [initialRoute, setInitialRoute] = useState('Login');

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const { token } = await getUserData();

        if (token) {
          setInitialRoute('Home');
        }
      } catch (e) {
        console.error("Gagal membaca session:", e);
      } finally {
        setIsLoading(false);
      }
    };

    checkLoginStatus();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <ActivityIndicator size="large" color="#2196F3" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {/* Gunakan state initialRoute untuk menentukan halaman pertama */}
      <Stack.Navigator initialRouteName={initialRoute}>
        <Stack.Screen 
            name="Login" 
            component={LoginScreen} 
            options={{ headerShown: false }} 
        />
        <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ 
                title: 'Dashboard Mahasiswa',
                headerLeft: () => null,
                gestureEnabled: false
            }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;