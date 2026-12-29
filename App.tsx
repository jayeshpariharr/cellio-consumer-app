import React, { useState } from 'react';
import {
  SafeAreaView, View, Text, ScrollView, Image, TextInput, TouchableOpacity, StyleSheet, Modal, StatusBar,
} from 'react-native';
import { CONSUMER_PRODUCTS, ZONES, MobileProduct, MerchantOffer } from './src/data/catalog';

const COLORS = {
  blue: '#1458DD',
  deepBlue: '#103FA3',
  amber: '#FFB800',
  navy: '#15243B',
  softBlue: '#EFF5FF',
  softAmber: '#FFF3D1',
  bg: '#F8FAFD',
  card: '#FFFFFF',
  text: '#172033',
  muted: '#64748B',
  border: '#E2E8F0',
  success: '#16865B',
};

const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

type TabKey = 'home' | 'new' | 'repick' | 'sell' | 'orders';

export default function App() {
  const [tab, setTab] = useState<TabKey>('home');
  const [zone, setZone] = useState(ZONES[0]);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<MobileProduct | null>(null);
  const [pref, setPref] = useState<'recommended' | 'lowest' | 'gift' | 'fastest'>('recommended');
  const [orders, setOrders] = useState<{ id: string; item: string; merchant: string; price: number; type: string; status: string }[]>([]);
  const [sellModel, setSellModel] = useState('Motorola G86 Power');
  const [sellEst, setSellEst] = useState<number | null>(null);

  const filtered = CONSUMER_PRODUCTS.filter((p) => {
    if (tab === 'new' && p.category !== 'new') return false;
    if (tab === 'repick' && p.category !== 'repick') return false;
    const q = query.trim().toLowerCase();
    return !q || `${p.brand} ${p.name} ${p.variant}`.toLowerCase().includes(q);
  });

  const pickOffer = (p: MobileProduct): MerchantOffer => {
    const list = [...p.offers];
    if (pref === 'lowest') list.sort((a, b) => a.price - b.price);
    else if (pref === 'gift') list.sort((a, b) => b.giftValue - a.giftValue);
    else if (pref === 'fastest') list.sort((a, b) => a.deliveryMins - b.deliveryMins);
    return list[0];
  };

  const placeOrder = (p: MobileProduct, o: MerchantOffer, type: 'Buy Now' | 'Reserve & Inspect') => {
    const id = `${type === 'Buy Now' ? 'ORD' : 'VM'}-${Math.floor(10000 + Math.random() * 89999)}`;
    setOrders([{ id, item: `${p.name} (${p.variant})`, merchant: o.merchantName, price: o.price, type, status: 'Confirmed' }, ...orders]);
    setSelected(null);
    setTab('orders');
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.card} />

      {/* Header */}
      <View style={styles.header}>
        <Image source={require('./assets/Cellio_Logo_Transparent.png')} style={styles.logo} resizeMode="contain" />
        <TouchableOpacity
          style={styles.zonePill}
          onPress={() => setZone(ZONES[(ZONES.indexOf(zone) + 1) % ZONES.length])}
        >
          <Text style={styles.zoneText}>📍 {zone}</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      {(tab === 'home' || tab === 'new' || tab === 'repick') && (
        <View style={styles.searchWrap}>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search Pixel, iPhone, iQOO, Moto, RePick..."
            placeholderTextColor={COLORS.muted}
            style={styles.searchInput}
          />
        </View>
      )}

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollPad}>
        {tab === 'home' && (
          <View style={styles.heroCard}>
            <Text style={styles.heroBadge}>LOCAL ELECTRONICS MARKETPLACE</Text>
            <Text style={styles.heroTitle}>Compare nearby shop offers in seconds</Text>
            <Text style={styles.heroSub}>One clean product card per model • Buy Now or Reserve &amp; Inspect</Text>
            <View style={styles.budgetRow}>
              {['Under ₹15k', '₹15k–₹25k', '₹25k–₹50k', '₹50k+'].map((b) => (
                <View key={b} style={styles.budgetChip}><Text style={styles.budgetText}>{b}</Text></View>
              ))}
            </View>
          </View>
        )}

        {(tab === 'home' || tab === 'new' || tab === 'repick') && (
          <View style={styles.grid}>
            {filtered.map((p) => (
              <TouchableOpacity key={p.id} style={styles.productCard} onPress={() => { setPref('recommended'); setSelected(p); }}>
                <View style={styles.imgStage}>
                  <Image source={{ uri: p.image }} style={styles.prodImg} resizeMode="contain" />
                  {p.category === 'repick' && (
                    <View style={styles.condTag}><Text style={styles.condText}>{p.condition}</Text></View>
                  )}
                </View>
                <Text style={styles.brandText}>{p.brand}</Text>
                <Text style={styles.prodName} numberOfLines={2}>{p.name}</Text>
                <Text style={styles.prodVar} numberOfLines={1}>{p.variant}</Text>
                <Text style={styles.priceText}>{inr(p.price)}</Text>
                <Text style={styles.shopMeta}>{p.shopsCount} local shop{p.shopsCount > 1 ? 's' : ''}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {tab === 'sell' && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Check Your Phone&apos;s Value</Text>
            <Text style={styles.muted}>Get an instant estimated base price &amp; private dealer offers.</Text>
            <TextInput value={sellModel} onChangeText={setSellModel} style={[styles.searchInput, { marginTop: 12 }]} placeholder="Brand & Model" />
            <TouchableOpacity style={styles.primaryBtn} onPress={() => setSellEst(11200)}>
              <Text style={styles.primaryBtnText}>Calculate Estimated Value</Text>
            </TouchableOpacity>
            {sellEst != null && (
              <View style={styles.estBox}>
                <Text style={styles.estLabel}>Estimated Base Price ({sellModel})</Text>
                <Text style={styles.estVal}>{inr(sellEst)}</Text>
                <Text style={styles.estNote}>Your phone number stays private. Verified shops bid blindly.</Text>
              </View>
            )}
          </View>
        )}

        {tab === 'orders' && (
          <View style={{ gap: 10 }}>
            <Text style={styles.sectionTitle}>My Orders &amp; Reservations</Text>
            {orders.length === 0 ? (
              <View style={styles.card}><Text style={styles.muted}>No orders yet. Open any phone to Buy Now or Reserve &amp; Inspect.</Text></View>
            ) : orders.map((o) => (
              <View key={o.id} style={styles.card}>
                <View style={styles.rowBetween}>
                  <Text style={styles.orderId}>{o.id}</Text>
                  <View style={styles.greenBadge}><Text style={styles.greenText}>{o.status}</Text></View>
                </View>
                <Text style={styles.prodName}>{o.item}</Text>
                <Text style={styles.muted}>{o.type} • {o.merchant}</Text>
                <Text style={styles.priceText}>{inr(o.price)}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Multi-Merchant PDP Modal */}
      <Modal visible={!!selected} animationType="slide" onRequestClose={() => setSelected(null)}>
        {selected && (() => {
          const offer = pickOffer(selected);
          return (
            <SafeAreaView style={styles.root}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle} numberOfLines={1}>{selected.name}</Text>
                <TouchableOpacity onPress={() => setSelected(null)}><Text style={styles.closeText}>Close</Text></TouchableOpacity>
              </View>
              <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }}>
                <View style={styles.pdpImgBox}>
                  <Image source={{ uri: selected.image }} style={styles.pdpImg} resizeMode="contain" />
                </View>
                <View>
                  <Text style={styles.brandText}>{selected.brand} • {selected.variant}</Text>
                  <Text style={styles.pdpPrice}>Available from {inr(selected.price)}</Text>
                  <Text style={styles.muted}>{selected.shopsCount} local shops in Vapi • In Stock Today</Text>
                </View>

                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
                  {([['recommended', 'Recommended'], ['lowest', 'Lowest Price'], ['gift', 'Best Gift'], ['fastest', 'Fastest']] as const).map(([k, lbl]) => (
                    <TouchableOpacity key={k} style={[styles.prefPill, pref === k && styles.prefPillActive]} onPress={() => setPref(k)}>
                      <Text style={[styles.prefText, pref === k && { color: '#FFFFFF' }]}>{lbl}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>

                <View style={styles.dealCard}>
                  <Text style={styles.dealBadge}>MATCHED LOCAL DEAL</Text>
                  <Text style={styles.dealMerchant}>{offer.merchantName}</Text>
                  <Text style={styles.muted}>{offer.area} • {offer.distKm} km • ~{offer.deliveryMins} min delivery</Text>
                  <Text style={styles.dealGift}>Gift: {offer.giftLabel} • {offer.warranty}</Text>
                  <Text style={styles.dealPrice}>{inr(offer.price)}</Text>
                  <TouchableOpacity style={styles.primaryBtn} onPress={() => placeOrder(selected, offer, 'Buy Now')}>
                    <Text style={styles.primaryBtnText}>Buy Now — {inr(offer.price)}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.secondaryBtn} onPress={() => placeOrder(selected, offer, 'Reserve & Inspect')}>
                    <Text style={styles.secondaryBtnText}>Reserve &amp; Inspect</Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </SafeAreaView>
          );
        })()}
      </Modal>

      {/* Bottom Tab Bar */}
      <View style={styles.tabBar}>
        {([['home', '🏠', 'Home'], ['new', '📱', 'New'], ['repick', '♻️', 'RePick'], ['sell', '💰', 'Sell'], ['orders', '📦', 'Orders']] as const).map(([k, ic, lbl]) => (
          <TouchableOpacity key={k} style={styles.tabItem} onPress={() => setTab(k)}>
            <Text style={{ fontSize: 18 }}>{ic}</Text>
            <Text style={[styles.tabLabel, tab === k && { color: COLORS.blue, fontWeight: '800' }]}>{lbl}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14, paddingVertical: 10, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  logo: { width: 108, height: 30 },
  zonePill: { backgroundColor: COLORS.softBlue, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
  zoneText: { color: COLORS.deepBlue, fontSize: 11, fontWeight: '700' },
  searchWrap: { paddingHorizontal: 14, paddingVertical: 10, backgroundColor: COLORS.card },
  searchInput: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: 13, color: COLORS.text },
  scroll: { flex: 1 },
  scrollPad: { padding: 14, gap: 14, paddingBottom: 28 },
  heroCard: { backgroundColor: COLORS.navy, borderRadius: 20, padding: 16, gap: 6 },
  heroBadge: { color: COLORS.amber, fontSize: 10, fontWeight: '800', letterSpacing: 0.6 },
  heroTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
  heroSub: { color: '#CBD5E1', fontSize: 12 },
  budgetRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 6 },
  budgetChip: { backgroundColor: 'rgba(255,255,255,0.12)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 99 },
  budgetText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  productCard: { width: '48.5%', backgroundColor: COLORS.card, borderRadius: 16, padding: 10, borderWidth: 1, borderColor: COLORS.border, gap: 3 },
  imgStage: { height: 116, backgroundColor: '#F8FAFC', borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  prodImg: { width: '85%', height: '85%' },
  condTag: { position: 'absolute', top: 6, left: 6, backgroundColor: COLORS.amber, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  condText: { fontSize: 9, fontWeight: '800', color: COLORS.text },
  brandText: { fontSize: 10, fontWeight: '700', color: COLORS.muted, textTransform: 'uppercase' },
  prodName: { fontSize: 13, fontWeight: '800', color: COLORS.text },
  prodVar: { fontSize: 11, color: COLORS.muted },
  priceText: { fontSize: 15, fontWeight: '800', color: COLORS.blue, marginTop: 2 },
  shopMeta: { fontSize: 10, color: COLORS.success, fontWeight: '700' },
  card: { backgroundColor: COLORS.card, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: COLORS.border, gap: 6 },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  muted: { fontSize: 12, color: COLORS.muted },
  primaryBtn: { backgroundColor: COLORS.blue, borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginTop: 8 },
  primaryBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  secondaryBtn: { backgroundColor: COLORS.card, borderWidth: 1.5, borderColor: COLORS.navy, borderRadius: 12, paddingVertical: 11, alignItems: 'center', marginTop: 6 },
  secondaryBtnText: { color: COLORS.navy, fontSize: 13, fontWeight: '800' },
  estBox: { backgroundColor: COLORS.softAmber, borderRadius: 12, padding: 12, marginTop: 10 },
  estLabel: { fontSize: 11, fontWeight: '700', color: COLORS.text },
  estVal: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  estNote: { fontSize: 11, color: '#78350F' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  orderId: { fontSize: 12, fontWeight: '800', color: COLORS.deepBlue },
  greenBadge: { backgroundColor: '#ECFDF5', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 99 },
  greenText: { color: COLORS.success, fontSize: 10, fontWeight: '800' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  modalTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text, flex: 1 },
  closeText: { color: COLORS.blue, fontWeight: '800', fontSize: 13 },
  pdpImgBox: { height: 220, backgroundColor: COLORS.card, borderRadius: 20, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: COLORS.border },
  pdpImg: { width: '75%', height: '85%' },
  pdpPrice: { fontSize: 22, fontWeight: '800', color: COLORS.text, marginTop: 2 },
  prefPill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 99, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border },
  prefPillActive: { backgroundColor: COLORS.blue, borderColor: COLORS.blue },
  prefText: { fontSize: 12, fontWeight: '800', color: COLORS.text },
  dealCard: { backgroundColor: COLORS.softBlue, borderRadius: 20, padding: 16, borderWidth: 2, borderColor: COLORS.blue, gap: 4 },
  dealBadge: { fontSize: 10, fontWeight: '800', color: COLORS.blue },
  dealMerchant: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  dealGift: { fontSize: 12, fontWeight: '700', color: COLORS.success },
  dealPrice: { fontSize: 26, fontWeight: '800', color: COLORS.text, marginTop: 4 },
  tabBar: { flexDirection: 'row', backgroundColor: COLORS.card, borderTopWidth: 1, borderTopColor: COLORS.border, paddingVertical: 8 },
  tabItem: { flex: 1, alignItems: 'center', gap: 2 },
  tabLabel: { fontSize: 10, fontWeight: '600', color: COLORS.muted },
});
