import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import KarsilamaEkrani from './src/ekranlar/KarsilamaEkrani';
import Sekmeler from './src/gezinme/Sekmeler';

const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Karsilama" component={KarsilamaEkrani} />
                <Stack.Screen name="Sekmeler" component={Sekmeler} />
            </Stack.Navigator>
            <StatusBar style="light" />
        </NavigationContainer>
    );
}