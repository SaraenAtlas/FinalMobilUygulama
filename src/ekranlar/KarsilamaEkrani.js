import { StyleSheet, View, Text, Button } from 'react-native';
import { renkler } from '../sabitler/renkler';

export default function KarsilamaEkrani({ navigation }) {
    return (
        <View style={styles.ekran}>
            <Text style={styles.baslik}>Kahraman Takım Kurucu</Text>
            <Button
                title="Takımını Kur"
                color={renkler.vurgu}
                onPress={() => navigation.navigate('Sekmeler')}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    ekran: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        backgroundColor: renkler.zemin,
    },
    baslik: {
        color: renkler.yazi,
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 24,
    },
});