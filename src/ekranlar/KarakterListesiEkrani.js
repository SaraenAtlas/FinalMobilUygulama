import { StyleSheet, View, Text, Button } from 'react-native';
import { renkler } from '../sabitler/renkler';

export default function KarakterListesiEkrani({ navigation }) {
    return (
        <View style={styles.ekran}>
            <Text style={styles.yazi}>Karakter listesi burada olacak</Text>
            <Button
                title="Detayı dene"
                color={renkler.vurgu}
                onPress={() => navigation.navigate('KarakterDetay', { id: 1 })}
            />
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
    yazi: { color: renkler.yazi, fontSize: 18, marginBottom: 16 },
});