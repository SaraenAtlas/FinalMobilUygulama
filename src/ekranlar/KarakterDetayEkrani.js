import { StyleSheet, View, Text } from 'react-native';
import { renkler } from '../sabitler/renkler';

export default function KarakterDetayEkrani({ route }) {
    const { id } = route.params;

    return (
        <View style={styles.ekran}>
            <Text style={styles.yazi}>Seçilen karakterin id'si: {id}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    ekran: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: renkler.zemin,
    },
    yazi: { color: renkler.yazi, fontSize: 18 },
});