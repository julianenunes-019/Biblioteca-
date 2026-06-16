import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator} from '@react-navigation/native-stack';

import Home from './screens/Home';
import Sobre from './screens/Sobre';
import Funcionalidades from './screens/Funcionalidades';
import Desenvolvedores from './screens/Desenvolvedores';
import Contatos from './screens/Contatos';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false}}>
       <Stack.Screen name="Home" component={Home} />
    <Stack.Screen name="Sobre" component={Sobre} />
    <Stack.Screen name="Funcionalidades" component={Funcionalidades} />
    <Stack.Screen name="Desenvolvedores" component={Desenvolvedores} />
    <Stack.Screen name="Contatos" component={Contatos} />
        
        </Stack.Navigator>
    </NavigationContainer>
  );
}