import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, Alert, StyleSheet, ActivityIndicator } from 'react-native';
import { firestore, auth } from './firebaseConfig';
import { clearUserData } from './storage';

interface Student {
  id: string;
  nama: string;
  nim: string;
  prodi: string;
}

const HomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const snapshot = await firestore().collection('students').get();
        const studentList: Student[] = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        })) as Student[];
        setStudents(studentList);
      } catch (error: any) {
        Alert.alert('Error', 'Gagal mengambil data mahasiswa: ' + error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  const handleLogout = async () => {
    try {
        await auth().signOut();
        await clearUserData();
        navigation.replace('Login');
    } catch (error: any) {
        Alert.alert('Error Logout', error.message);
    }
  };

  const renderStudent = ({ item }: { item: Student }) => (
    <View style={styles.card}>
      <Text style={styles.textBold}>Nama: {item.nama}</Text>
      <Text>NIM: {item.nim}</Text>
      <Text>Prodi: {item.prodi}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Data Mahasiswa</Text>
        <Button title="Logout" color="red" onPress={handleLogout} />
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <FlatList
            data={students}
            keyExtractor={(item) => item.id}
            renderItem={renderStudent}
            ListEmptyComponent={<Text style={{textAlign: 'center', marginTop: 20}}>Tidak ada data mahasiswa.</Text>}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    title: { fontSize: 20, fontWeight: 'bold' },
    card: { padding: 15, backgroundColor: 'white', marginBottom: 10, borderRadius: 8, elevation: 2 },
    textBold: { fontWeight: 'bold', fontSize: 16 }
});

export default HomeScreen;