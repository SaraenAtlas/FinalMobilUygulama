import { StyleSheet, View, Text } from 'react-native';
import { renkler } from '../sabitler/renkler';
import { KAPASITE, AGIRLIKLI_STAT } from '../sabitler/takimKurali';

export default function TakimimEkrani() {
    return (
        <View style={styles.ekran}>
            <Text style={styles.yazi}>Takımın henüz boş</Text>
            <Text style={styles.kural}>
                Kapasite: {KAPASITE} · Ağırlıklı stat: {AGIRLIKLI_STAT}
            </Text>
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
    kural: { color: renkler.solukYazi, marginTop: 8 },
});