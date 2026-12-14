import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useInventory } from '@/context/inventory-context';
import type { Product } from '@/context/inventory-context';

const colors = {
  ink: '#17221D',
  muted: '#7D8982',
  green: '#26734D',
  paleGreen: '#E8F3EC',
  canvas: '#F7F8F5',
  line: '#E8EBE6',
  amber: '#F5A623',
  red: '#D85A4A',
};

function ProductRow({ product }: { product: Product }) {
  return (
    <View style={styles.productRow}>
      <View style={styles.productIcon}>
        <Text style={styles.productEmoji}>{product.emoji}</Text>
      </View>
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
        <Text style={styles.productMeta}>{product.sku} · {product.category}</Text>
      </View>
      <View style={styles.stockInfo}>
        <Text style={[styles.stockNumber, product.quantity <= 10 && styles.lowStockText]}>
          {product.quantity}
        </Text>
        <Text style={styles.stockLabel}>in stock</Text>
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const { products } = useInventory();
  const totalUnits = products.reduce((sum, product) => sum + product.quantity, 0);
  const inventoryValue = products.reduce((sum, product) => sum + product.quantity * product.price, 0);
  const lowStockProducts = products.filter((product) => product.quantity <= 10);
  const recentProducts = products.slice(0, 3);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <View style={styles.brandLockup}>
            <View style={styles.brandMark}><Text style={styles.brandMarkText}>S</Text></View>
            <Text style={styles.brandName}>stockwise</Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Notifications" style={styles.notificationButton}>
            <Text style={styles.notificationIcon}>🔔</Text>
            {lowStockProducts.length > 0 && <View style={styles.notificationDot} />}
          </Pressable>
        </View>

        <View style={styles.heading}>
          <Text style={styles.eyebrow}>YOUR BUSINESS AT A GLANCE</Text>
          <Text style={styles.title}>Inventory overview</Text>
          <Text style={styles.subtitle}>Here’s what’s happening with your stock.</Text>
        </View>

        <View style={styles.heroCard}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroLabel}>TOTAL INVENTORY VALUE</Text>
              <Text style={styles.heroValue}>${inventoryValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</Text>
            </View>
            <View style={styles.heroBadge}><Text style={styles.heroBadgeText}>↗  12.8%</Text></View>
          </View>
          <View style={styles.heroDivider} />
          <View style={styles.heroBottom}>
            <Text style={styles.heroFootnote}>Compared to last month</Text>
            <View style={styles.sparkline}>
              {[18, 30, 24, 43, 35, 54, 45, 70, 60, 82].map((height, index) => (
                <View key={index} style={[styles.sparkBar, { height }]} />
              ))}
            </View>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#EAF2FF' }]}><Text>▦</Text></View>
            <Text style={styles.statValue}>{products.length}</Text>
            <Text style={styles.statLabel}>Products</Text>
            <Text style={styles.statHint}>Across your catalog</Text>
          </View>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#FFF4E4' }]}><Text>◉</Text></View>
            <Text style={styles.statValue}>{totalUnits}</Text>
            <Text style={styles.statLabel}>Units in stock</Text>
            <Text style={styles.statHint}>Ready to sell</Text>
          </View>
        </View>

        {lowStockProducts.length > 0 && (
          <Pressable style={styles.alertCard} onPress={() => router.navigate('/explore')}>
            <View style={styles.alertIcon}><Text style={styles.alertIconText}>!</Text></View>
            <View style={styles.alertCopy}>
              <Text style={styles.alertTitle}>You’re running low</Text>
              <Text style={styles.alertSubtitle}>
                {lowStockProducts.length} {lowStockProducts.length === 1 ? 'product needs' : 'products need'} a restock
              </Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
        )}

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Recently updated</Text>
            <Text style={styles.sectionSubtitle}>Your latest inventory</Text>
          </View>
          <Pressable onPress={() => router.navigate('/explore')} hitSlop={8}>
            <Text style={styles.seeAll}>View all  ›</Text>
          </Pressable>
        </View>
        <View style={styles.productList}>
          {recentProducts.map((product) => <ProductRow key={product.id} product={product} />)}
        </View>

        <Pressable style={styles.addButton} onPress={() => router.navigate('/explore')}>
          <Text style={styles.addButtonPlus}>＋</Text>
          <Text style={styles.addButtonText}>Manage inventory</Text>
        </Pressable>
        <Text style={styles.footerNote}>STOCKWISE · INVENTORY MADE SIMPLE</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingHorizontal: 22, paddingBottom: 28, maxWidth: 720, width: '100%', alignSelf: 'center' },
  topBar: { height: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brandLockup: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  brandMark: { width: 30, height: 30, borderRadius: 10, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center' },
  brandMarkText: { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
  brandName: { color: colors.ink, fontSize: 17, fontWeight: '800', letterSpacing: -0.5 },
  notificationButton: { width: 38, height: 38, borderRadius: 13, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.line, alignItems: 'center', justifyContent: 'center' },
  notificationIcon: { color: colors.ink, fontSize: 20 },
  notificationDot: { position: 'absolute', top: 8, right: 8, width: 7, height: 7, borderRadius: 4, backgroundColor: colors.red },
  heading: { marginTop: 25, marginBottom: 20 },
  eyebrow: { color: colors.green, fontSize: 10, fontWeight: '800', letterSpacing: 1.4, marginBottom: 8 },
  title: { color: colors.ink, fontSize: 27, fontWeight: '800', letterSpacing: -0.8 },
  subtitle: { color: colors.muted, fontSize: 13, marginTop: 6 },
  heroCard: { borderRadius: 22, backgroundColor: '#1C382B', padding: 21, overflow: 'hidden' },
  heroTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  heroLabel: { color: '#A8C1B2', fontSize: 10, fontWeight: '700', letterSpacing: 1.1 },
  heroValue: { color: '#FFFFFF', fontSize: 32, fontWeight: '800', letterSpacing: -1, marginTop: 9 },
  heroBadge: { backgroundColor: '#315542', paddingHorizontal: 10, paddingVertical: 7, borderRadius: 20 },
  heroBadgeText: { color: '#B9E6C7', fontSize: 11, fontWeight: '700' },
  heroDivider: { height: 1, backgroundColor: '#365242', marginTop: 20, marginBottom: 13 },
  heroBottom: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  heroFootnote: { color: '#A8C1B2', fontSize: 11, paddingBottom: 3 },
  sparkline: { height: 34, flexDirection: 'row', alignItems: 'flex-end', gap: 4 },
  sparkBar: { width: 5, borderTopLeftRadius: 3, borderTopRightRadius: 3, backgroundColor: '#8AC79F', opacity: 0.8 },
  statsGrid: { flexDirection: 'row', gap: 12, marginTop: 14 },
  statCard: { flex: 1, padding: 15, backgroundColor: '#FFFFFF', borderRadius: 17, borderWidth: 1, borderColor: colors.line },
  statIcon: { width: 30, height: 30, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginBottom: 11 },
  statValue: { color: colors.ink, fontSize: 22, fontWeight: '800', letterSpacing: -0.5 },
  statLabel: { color: colors.ink, fontSize: 12, fontWeight: '700', marginTop: 2 },
  statHint: { color: colors.muted, fontSize: 10, marginTop: 5 },
  alertCard: { flexDirection: 'row', alignItems: 'center', padding: 14, marginTop: 14, borderRadius: 16, backgroundColor: '#FFF6E9', borderWidth: 1, borderColor: '#F8E7C8' },
  alertIcon: { width: 34, height: 34, borderRadius: 12, backgroundColor: '#FFE7BD', alignItems: 'center', justifyContent: 'center' },
  alertIconText: { color: '#A96708', fontSize: 18, fontWeight: '800' },
  alertCopy: { flex: 1, marginLeft: 11 },
  alertTitle: { color: '#754D16', fontSize: 12, fontWeight: '800' },
  alertSubtitle: { color: '#9B7946', fontSize: 10, marginTop: 3 },
  chevron: { color: '#9B7946', fontSize: 23, paddingHorizontal: 3 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 25, marginBottom: 12 },
  sectionTitle: { color: colors.ink, fontSize: 16, fontWeight: '800', letterSpacing: -0.3 },
  sectionSubtitle: { color: colors.muted, fontSize: 11, marginTop: 4 },
  seeAll: { color: colors.green, fontSize: 11, fontWeight: '700' },
  productList: { backgroundColor: '#FFFFFF', borderRadius: 17, borderWidth: 1, borderColor: colors.line, paddingHorizontal: 13 },
  productRow: { minHeight: 68, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#F0F1EE' },
  productIcon: { width: 40, height: 40, borderRadius: 13, backgroundColor: '#F4F5F1', alignItems: 'center', justifyContent: 'center' },
  productEmoji: { fontSize: 20 },
  productInfo: { flex: 1, marginLeft: 11, marginRight: 8 },
  productName: { color: colors.ink, fontSize: 11, fontWeight: '700' },
  productMeta: { color: colors.muted, fontSize: 9, marginTop: 4 },
  stockInfo: { minWidth: 48, alignItems: 'flex-end' },
  stockNumber: { color: colors.ink, fontSize: 14, fontWeight: '800' },
  lowStockText: { color: colors.red },
  stockLabel: { color: colors.muted, fontSize: 9, marginTop: 2 },
  addButton: { height: 49, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.green, borderRadius: 15, marginTop: 17 },
  addButtonPlus: { color: '#FFFFFF', fontSize: 19, fontWeight: '600', marginTop: -2 },
  addButtonText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  footerNote: { color: '#A4ADA7', fontSize: 8, fontWeight: '700', letterSpacing: 1.5, textAlign: 'center', marginTop: 21 },
});
