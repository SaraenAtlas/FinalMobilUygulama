import { createNativeStackNavigator } from '@react-navigation/native-stack';
import KarakterListesiEkrani from '../ekranlar/KarakterListesiEkrani';
import KarakterDetayEkrani from '../ekranlar/KarakterDetayEkrani';
import { renkler } from '../sabitler/renkler';

const Stack = createNativeStackNavigator();

export default function KarakterlerStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: renkler.yuzey },
                headerTintColor: renkler.yazi,
            }}
        >
            <Stack.Screen
                name="KarakterListesi"
                component={KarakterListesiEkrani}
                options={{ title: 'Karakterler' }}
            />
            <Stack.Screen
                name="KarakterDetay"
                component={KarakterDetayEkrani}
                options={{ title: 'Karakter Detayı' }}
            />
        </Stack.Navigator>
    );
}