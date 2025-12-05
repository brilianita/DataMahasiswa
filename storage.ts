import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveUserData = async (userId: string, token: string) => {
  try {
    await AsyncStorage.setItem('userId', userId);
    await AsyncStorage.setItem('token', token);
  } catch (error) {
    console.error('Error saving user data:', error);
  }
};

export const getUserData = async () => {
  try {
    const userId = await AsyncStorage.getItem('userId');
    const token = await AsyncStorage.getItem('token');
    return { userId, token };
  } catch (error) {
    console.error('Error getting user data:', error);
    return { userId: null, token: null };
  }
};

export const clearUserData = async () => {
  try {
    await AsyncStorage.removeItem('userId');
    await AsyncStorage.removeItem('token');
  } catch (error) {
    console.error('Error clearing user data:', error);
  }
};