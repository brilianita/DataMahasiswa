import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity,
  Alert, 
  StyleSheet, 
  Image 
} from 'react-native';
import { auth } from './firebaseConfig';
import { saveUserData } from './storage';

const LoginScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if(!email || !password) {
        Alert.alert('Perhatian', 'Email dan password harus diisi');
        return;
    }

    setLoading(true);
    try {
      const userCredential = await auth().signInWithEmailAndPassword(email, password);
      const user = userCredential.user;
      
      if (user) {
          const token = await user.getIdToken();
          await saveUserData(user.uid, token);
          navigation.replace('Home'); 
      }
    } catch (error: any) {
      console.error('Login error:', error);
      Alert.alert('Login Gagal', 'Email atau password salah.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        
        {/* LOGO UNDIP */}
        <Image
          source={require('./Logo.png')}
          style={styles.logo} 
        />

        <Text style={styles.title}>Login</Text>
        <Text style={styles.subtitle}>Universitas Diponegoro</Text>

        {/* INPUT EMAIL */}
        <TextInput
          placeholder="Masukkan email"
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        {/* INPUT PASSWORD */}
        <TextInput
          placeholder="Password"
          placeholderTextColor="#999"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
        />

        {/* TOMBOL LOGIN CUSTOM */}
        <TouchableOpacity 
            style={styles.loginButton} 
            onPress={handleLogin}
            disabled={loading}
        >
          <Text style={styles.loginButtonText}>
            {loading ? 'LOADING...' : 'LOGIN'}
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: '#ffffff', // Latar putih bersih
        justifyContent: 'center',
        padding: 20 
    },
    contentContainer: {
        // Agar konten agak naik sedikit ke atas (visual centering)
        marginTop: -50 
    },
    logo: {
        width: 100,
        height: 120,
        resizeMode: 'contain',
        alignSelf: 'center',
        marginBottom: 20
    },
    title: { 
        fontSize: 28, 
        fontWeight: 'bold', 
        color: '#333', 
        textAlign: 'center',
        marginBottom: 5
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 40 // Jarak agak jauh ke input text
    },
    input: { 
        borderWidth: 1, 
        borderColor: '#ddd', // Border abu-abu halus
        backgroundColor: '#fff',
        borderRadius: 8, // Rounded corners
        paddingVertical: 12,
        paddingHorizontal: 15,
        marginBottom: 15,
        fontSize: 16,
        color: '#333'
    },
    loginButton: {
        backgroundColor: '#2196F3', // Warna biru khas tombol itu
        paddingVertical: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
        elevation: 2 // Efek bayangan dikit di Android
    },
    loginButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 0.5
    }
});

export default LoginScreen;