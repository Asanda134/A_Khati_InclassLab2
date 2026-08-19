import { useContext } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { CartContext } from '../context/CartContext';

export default function UserDetailsScreen() {
  const { userInfo, setUserInfo } = useContext(CartContext);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        value={userInfo.name}
        onChangeText={(text) => setUserInfo((prev) => ({ ...prev, name: text }))}
        placeholder="Enter your name"
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        value={userInfo.email}
        onChangeText={(text) => setUserInfo((prev) => ({ ...prev, email: text }))}
        placeholder="Enter your email"
        keyboardType="email-address"
      />

      <Text style={styles.label}>Phone Number</Text>
      <TextInput
        style={styles.input}
        value={userInfo.phone}
        onChangeText={(text) => setUserInfo((prev) => ({ ...prev, phone: text }))}
        placeholder="Enter your phone number"
        keyboardType="phone-pad"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  label: { fontSize: 14, fontWeight: 'bold', marginTop: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10, marginTop: 4 },
});