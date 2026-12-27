import React, { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { CellioColors } from './src/theme/tokens';
import { ConsumerApi } from './src/api/client';

type Tab = 'home' | 'repick' | 'sell' | 'repair' | 'bookings';

export default function App() {
  const [tab, setTab] = useState<Tab>('home');
  const [locality, setLocality] = useState('gunjan');
  const [listings, setListings] = useState<any[]>([]);
  const [statusNote, setStatusNote] = useState('Connecting to Cellio API…');

  useEffect(() => {
    ConsumerApi.listNearby(locality)
      .then((rows) => {
        setListings(rows);
        setStatusNote(`${rows.length} live hyperlocal listings (${locality.toUpperCase()})`);
      })
      .catch(() => setStatusNote('Offline preview — start cellio-backend on port 4000'));
  }, [locality]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.wordmark}>
          cellio<Text style={{ color: CellioColors.amber }}>.</Text>
        </Text>
        <TouchableOpacity
          style={styles.zoneChip}
          onPress={() => setLocality((z) => (z === 'gunjan' ? 'chala' : z === 'chala' ? 'gidc' : 'gunjan'))}
        >
          <Text style={styles.zoneText}>{locality.toUpperCase()}, VAPI</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.heroCard}>
          <Text style={styles.heroBadge}>LOCAL ELECTRONICS MARKETPLACE</Text>
          <Text style={styles.heroTitle}>Inspect at a nearby shop before paying.</Text>
          <Text style={styles.heroSub}>{statusNote}</Text>
        </View>

        {tab === 'home' && listings.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.cardMeta}>{item.conditionGrade} • {item.sellerDisplayLabel}</Text>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardPrice}>₹{(item.publicPricePaise / 100).toLocaleString('en-IN')}</Text>
          </View>
        ))}

        {tab === 'repick' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>RePick (Previously Owned)</Text>
            <Text style={styles.cardMeta}>Cosmetic grade, battery health, bill & repair history listed separately.</Text>
          </View>
        )}

        {tab === 'sell' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Sell & Upgrade (Blind Bidding)</Text>
            <Text style={styles.cardMeta}>Your mobile number stays private while KYB-verified shops bid on your device.</Text>
          </View>
        )}

        {tab === 'repair' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Repair Discovery (Private Calling)</Text>
            <Text style={styles.cardMeta}>Submit an issue to receive a proxy calling number & shop location. Calls may be recorded.</Text>
          </View>
        )}

        {tab === 'bookings' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>My Reservations</Text>
            <Text style={styles.cardMeta}>Authoritative reservation status syncs directly with cellio-backend.</Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.bottomNav}>
        {(['home', 'repick', 'sell', 'repair', 'bookings'] as Tab[]).map((t) => (
          <TouchableOpacity key={t} style={styles.navItem} onPress={() => setTab(t)}>
            <Text style={[styles.navText, tab === t && styles.navActive]}>{t.toUpperCase()}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: CellioColors.bg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: CellioColors.surface, borderBottomWidth: 1, borderBottomColor: CellioColors.border },
  wordmark: { fontSize: 26, fontWeight: '800', color: CellioColors.blue, letterSpacing: -0.5 },
  zoneChip: { backgroundColor: CellioColors.blueLight, borderWidth: 1, borderColor: CellioColors.blueSoft, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12 },
  zoneText: { fontSize: 11, fontWeight: '700', color: CellioColors.blueDeep },
  body: { padding: 16, gap: 12 },
  heroCard: { backgroundColor: CellioColors.blue, borderRadius: 18, padding: 18, gap: 6 },
  heroBadge: { fontSize: 10, fontWeight: '800', color: CellioColors.amber, letterSpacing: 0.8 },
  heroTitle: { fontSize: 20, fontWeight: '800', color: '#FFFFFF' },
  heroSub: { fontSize: 12, color: '#DCE8FF' },
  card: { backgroundColor: CellioColors.surface, borderRadius: 14, borderWidth: 1, borderColor: CellioColors.border, padding: 14, gap: 4 },
  cardMeta: { fontSize: 12, color: CellioColors.muted },
  cardTitle: { fontSize: 15, fontWeight: '700', color: CellioColors.ink },
  cardPrice: { fontSize: 17, fontWeight: '800', color: CellioColors.blueDeep, marginTop: 4 },
  bottomNav: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: CellioColors.surface, borderTopWidth: 1, borderTopColor: CellioColors.border, paddingVertical: 12 },
  navItem: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 },
  navText: { fontSize: 11, fontWeight: '600', color: CellioColors.muted },
  navActive: { color: CellioColors.blue, fontWeight: '800' },
});
