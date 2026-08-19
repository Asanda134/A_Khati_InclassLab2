import { useContext } from 'react';
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet, Button } from 'react-native';
import { CartContext } from '../context/CartContext';

const foodItems = [
  { id: '1', name: 'Cheeseburger', price: 55, image: 'https://picsum.photos/seed/burger/150' },
  { id: '2', name: 'Margherita Pizza', price: 90, image: 'https://picsum.photos/seed/pizza/150' },
  { id: '3', name: 'Chicken Wrap', price: 45, image: 'https://picsum.photos/seed/wrap/150' },
  { id: '4', name: 'Caesar Salad', price: 60, image: 'https://picsum.photos/seed/salad/150' },
];

export default function MenuScreen({ navigation }) {
  const { addToCart } = useContext(CartContext);

  return (
    <View style={styles.container}>
      <FlatList
        data={foodItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>R{item.price}</Text>
              <TouchableOpacity style={styles.button} onPress={() => addToCart(item)}>
                <Text style={styles.buttonText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
      <Button title="Go to Cart" onPress={() => navigation.navigate('Cart')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, marginTop: 40 },
  card: { flexDirection: 'row', marginBottom: 12, backgroundColor: '#f2f2f2', borderRadius: 8, overflow: 'hidden' },
  image: { width: 100, height: 100 },
  info: { flex: 1, padding: 10, justifyContent: 'center' },
  name: { fontSize: 16, fontWeight: 'bold' },
  price: { fontSize: 14, color: '#444', marginVertical: 4 },
  button: { backgroundColor: '#2e7d32', padding: 6, borderRadius: 6, alignSelf: 'flex-start' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});