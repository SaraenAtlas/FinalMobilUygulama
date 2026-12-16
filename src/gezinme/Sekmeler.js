import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import KarakterlerStack from './KarakterlerStack';
import TakimimEkrani from '../ekranlar/TakimimEkrani';
import { renkler } from '../sabitler/renkler';

const Tab = createBottomTabNavigator();

export default function Sekmeler() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: renkler.yuzey },
                headerTintColor: renkler.yazi,
                tabBarStyle: { backgroundColor: renkler.yuzey },
                tabBarActiveTintColor: renkler.vurgu,
                tabBarInactiveTintColor: renkler.solukYazi,
            }}
        >
            <Tab.Screen
                name="KarakterlerSekmesi"
                component={KarakterlerStack}
                options={{
                    title: 'Karakterler',
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="people" size={size} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="Takimim"
                component={TakimimEkrani}
                options={{
                    title: 'Takımım',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="shield" size={size} color={color} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}