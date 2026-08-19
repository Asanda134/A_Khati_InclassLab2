import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { CartProvider } from './context/CartContext';
import MenuScreen from './screens/MenuScreen';
import CartScreen from './screens/CartScreen';
import UserDetailsScreen from './screens/UserDetailsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Menu">
          <Stack.Screen name="Menu" component={MenuScreen} />
          <Stack.Screen name="Cart" component={CartScreen} />
          <Stack.Screen name="UserDetails" component={UserDetailsScreen} options={{ title: 'User Details' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}