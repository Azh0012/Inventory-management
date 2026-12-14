import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useInventory } from '@/context/inventory-context';
import type { Product } from '@/context/inventory-context';

const colors = {
  ink: '#17221D',
  muted: '#7D8982',
  green: '#26734D',
  paleGreen: '#E8F3EC',
  canvas: '#F7F8F5',
  line: '#E8EBE6',
  red: '#D85A4A',
};

const categories = ['Electronics', 'Home & Living', 'Accessories', 'Other'];
const categoryEmoji: Record<string, string> = {
  Electronics: '🎧',
  'Home & Living': '🏠',
  Accessories: '🎒',
  Other: '📦',
};

type Filter = 'All' | 'Low stock' | 'In stock';

function ProductCard({
  product,
  onChangeQuantity,
}: {
  product: Product;
  onChangeQuantity: (id: string, change: number) => void;
}) {
  const isLow = product.quantity <= 10;

  return (
    <View style={styles.productCard}>
      <View style={styles.productTop}>
        <View style={styles.productIcon}><Text style={styles.productEmoji}>{product.emoji}</Text></View>
        <View style={styles.productCopy}>
          <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
          <Text style={styles.productMeta}>{product.sku}  ·  {product.category}</Text>
        </View>
        <View style={[styles.stockBadge, isLow && styles.lowStockBadge]}>
          <View style={[styles.stockDot, isLow && styles.lowStockDot]} />
          <Text style={[styles.stockBadgeText, isLow && styles.lowStockText]}>
            {product.quantity === 0 ? 'Out of stock' : isLow ? 'Low stock' : 'In stock'}
          </Text>
        </View>
      </View>
      <View style={styles.productBottom}>
        <View>
          <Text style={styles.quantityLabel}>QUANTITY</Text>
          <Text style={[styles.quantityValue, isLow && styles.lowStockText]}>{product.quantity} <Text style={styles.unitsText}>units</Text></Text>
        </View>
        <View style={styles.productActions}>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <View style={styles.stepper}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Remove one ${product.name}`}
              disabled={product.quantity === 0}
              onPress={() => onChangeQuantity(product.id, -1)}
              style={[styles.stepperButton, product.quantity === 0 && styles.disabledButton]}>
              <Text style={styles.stepperSymbol}>−</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Add one ${product.name}`}
              onPress={() => onChangeQuantity(product.id, 1)}
              style={[styles.stepperButton, styles.addStepButton]}>
              <Text style={[styles.stepperSymbol, styles.addStepSymbol]}>＋</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

export default function InventoryScreen() {
  const { products, addProduct, updateQuantity } = useInventory();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('All');
  const [modalVisible, setModalVisible] = useState(false);
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [formError, setFormError] = useState('');

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesQuery =
        !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.sku.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery);
      const matchesFilter =
        filter === 'All' ||
        (filter === 'Low stock' && product.quantity <= 10) ||
        (filter === 'In stock' && product.quantity > 10);
      return matchesQuery && matchesFilter;
    });
  }, [filter, products, query]);

  const resetForm = () => {
    setName('');
    setSku('');
    setCategory(categories[0]);
    setQuantity('');
    setPrice('');
    setFormError('');
  };

  const closeModal = () => {
    setModalVisible(false);
    resetForm();
  };

  const saveProduct = () => {
    const parsedQuantity = Number(quantity);
    const parsedPrice = Number(price);
    if (!name.trim() || !sku.trim() || !quantity.trim() || !price.trim()) {
      setFormError('Complete every field before adding this product.');
      return;
    }
    if (!Number.isInteger(parsedQuantity) || parsedQuantity < 0 || !Number.isFinite(parsedPrice) || parsedPrice < 0) {
      setFormError('Enter a whole number for quantity and a valid non-negative price.');
      return;
    }
    if (products.some((product) => product.sku.toLowerCase() === sku.trim().toLowerCase())) {
      setFormError('That SKU is already in your inventory.');
      return;
    }

    addProduct({
      name: name.trim(),
      sku: sku.trim().toUpperCase(),
      category,
      quantity: parsedQuantity,
      price: parsedPrice,
      emoji: categoryEmoji[category] ?? categoryEmoji.Other,
    });
    closeModal();
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <View>
            <Text style={styles.eyebrow}>STOCKWISE</Text>
            <Text style={styles.title}>Inventory</Text>
          </View>
          <Pressable accessibilityRole="button" onPress={() => setModalVisible(true)} style={styles.addButton}>
            <Text style={styles.addButtonPlus}>＋</Text>
            <Text style={styles.addButtonText}>Add product</Text>
          </Pressable>
        </View>
        <Text style={styles.subtitle}>Keep every item organized and in check.</Text>

        <View style={styles.summaryCard}>
          <View style={styles.summaryIcon}><Text style={styles.summaryIconText}>▦</Text></View>
          <View style={styles.summaryCopy}>
            <Text style={styles.summaryValue}>{products.length} <Text style={styles.summaryLabel}>products</Text></Text>
            <Text style={styles.summaryHint}>{products.reduce((sum, product) => sum + product.quantity, 0)} total units on hand</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryLow}>
            <Text style={styles.summaryLowValue}>{products.filter((product) => product.quantity <= 10).length}</Text>
            <Text style={styles.summaryLowLabel}>need attention</Text>
          </View>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            accessibilityLabel="Search inventory"
            value={query}
            onChangeText={setQuery}
            placeholder="Search products, SKU, category..."
            placeholderTextColor="#A0AAA3"
            style={styles.searchInput}
            returnKeyType="search"
            clearButtonMode="while-editing"
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {(['All', 'Low stock', 'In stock'] as Filter[]).map((item) => {
            const selected = filter === item;
            const count = item === 'All'
              ? products.length
              : item === 'Low stock'
                ? products.filter((product) => product.quantity <= 10).length
                : products.filter((product) => product.quantity > 10).length;
            return (
              <Pressable
                key={item}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => setFilter(item)}
                style={[styles.filterChip, selected && styles.selectedFilter]}>
                <Text style={[styles.filterText, selected && styles.selectedFilterText]}>{item}</Text>
                <Text style={[styles.filterCount, selected && styles.selectedFilterCount]}>{count}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.listHeading}>
          <Text style={styles.listTitle}>All products</Text>
          <Text style={styles.resultCount}>{filteredProducts.length} items</Text>
        </View>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onChangeQuantity={updateQuantity} />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📦</Text>
            <Text style={styles.emptyTitle}>No products found</Text>
            <Text style={styles.emptySubtitle}>
              {products.length === 0 ? 'Add your first product to get started.' : 'Try a different search or filter.'}
            </Text>
            {products.length === 0 && (
              <Pressable onPress={() => setModalVisible(true)} style={styles.emptyAction}>
                <Text style={styles.emptyActionText}>Add your first product</Text>
              </Pressable>
            )}
          </View>
        )}
      </ScrollView>

      <Modal visible={modalVisible} animationType="slide" transparent onRequestClose={closeModal}>
        <KeyboardAvoidingView
          style={styles.modalBackdrop}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.modalCard}>
            <View style={styles.modalHandle} />
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalTitle}>Add a product</Text>
                <Text style={styles.modalSubtitle}>Add a new item to your inventory.</Text>
              </View>
              <Pressable accessibilityRole="button" accessibilityLabel="Close form" onPress={closeModal} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>×</Text>
              </Pressable>
            </View>
            <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
              <Text style={styles.fieldLabel}>PRODUCT NAME</Text>
              <TextInput
                accessibilityLabel="Product name"
                value={name}
                onChangeText={setName}
                placeholder="e.g. Cotton tote bag"
                placeholderTextColor="#A0AAA3"
                style={styles.fieldInput}
                autoCapitalize="words"
              />
              <Text style={styles.fieldLabel}>SKU</Text>
              <TextInput
                accessibilityLabel="SKU"
                value={sku}
                onChangeText={setSku}
                placeholder="e.g. CT-1035"
                placeholderTextColor="#A0AAA3"
                style={styles.fieldInput}
                autoCapitalize="characters"
                autoCorrect={false}
              />
              <Text style={styles.fieldLabel}>CATEGORY</Text>
              <View style={styles.categoryOptions}>
                {categories.map((item) => {
                  const selected = category === item;
                  return (
                    <Pressable
                      key={item}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                      onPress={() => setCategory(item)}
                      style={[styles.categoryChip, selected && styles.selectedCategory]}>
                      <Text style={[styles.categoryText, selected && styles.selectedCategoryText]}>{item}</Text>
                    </Pressable>
                  );
                })}
              </View>
              <View style={styles.formRow}>
                <View style={styles.formColumn}>
                  <Text style={styles.fieldLabel}>QUANTITY</Text>
                  <TextInput
                    accessibilityLabel="Quantity"
                    value={quantity}
                    onChangeText={setQuantity}
                    placeholder="0"
                    placeholderTextColor="#A0AAA3"
                    style={styles.fieldInput}
                    keyboardType="number-pad"
                  />
                </View>
                <View style={styles.formColumn}>
                  <Text style={styles.fieldLabel}>UNIT PRICE ($)</Text>
                  <TextInput
                    accessibilityLabel="Unit price"
                    value={price}
                    onChangeText={setPrice}
                    placeholder="0.00"
                    placeholderTextColor="#A0AAA3"
                    style={styles.fieldInput}
                    keyboardType="decimal-pad"
                  />
                </View>
              </View>
              {!!formError && <Text accessibilityRole="alert" style={styles.formError}>{formError}</Text>}
              <Pressable accessibilityRole="button" onPress={saveProduct} style={styles.saveButton}>
                <Text style={styles.saveButtonText}>Add to inventory</Text>
              </Pressable>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 26, maxWidth: 720, width: '100%', alignSelf: 'center' },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: { color: colors.green, fontSize: 9, fontWeight: '800', letterSpacing: 1.5, marginBottom: 5 },
  title: { color: colors.ink, fontSize: 28, fontWeight: '800', letterSpacing: -0.8 },
  subtitle: { color: colors.muted, fontSize: 12, marginTop: 5, marginBottom: 18 },
  addButton: { height: 39, flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12, borderRadius: 12, backgroundColor: colors.green },
  addButtonPlus: { color: '#FFFFFF', fontSize: 17, fontWeight: '600', marginTop: -2 },
  addButtonText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  summaryCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.line, borderRadius: 17, padding: 14, marginBottom: 16 },
  summaryIcon: { width: 39, height: 39, borderRadius: 13, backgroundColor: colors.paleGreen, alignItems: 'center', justifyContent: 'center' },
  summaryIconText: { color: colors.green, fontSize: 19 },
  summaryCopy: { flex: 1, marginLeft: 11 },
  summaryValue: { color: colors.ink, fontSize: 17, fontWeight: '800' },
  summaryLabel: { color: colors.ink, fontSize: 11, fontWeight: '600' },
  summaryHint: { color: colors.muted, fontSize: 9, marginTop: 4 },
  summaryDivider: { height: 34, width: 1, backgroundColor: colors.line, marginHorizontal: 13 },
  summaryLow: { minWidth: 62, alignItems: 'center' },
  summaryLowValue: { color: colors.red, fontSize: 17, fontWeight: '800' },
  summaryLowLabel: { color: colors.muted, fontSize: 8, marginTop: 3 },
  searchBox: { minHeight: 45, flexDirection: 'row', alignItems: 'center', borderRadius: 13, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.line, paddingHorizontal: 12 },
  searchIcon: { color: '#89958D', fontSize: 24, marginRight: 7, marginTop: -3 },
  searchInput: { flex: 1, height: 45, padding: 0, color: colors.ink, fontSize: 11 },
  filters: { gap: 8, paddingTop: 14, paddingBottom: 20 },
  filterChip: { height: 32, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 11, borderRadius: 18, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.line },
  selectedFilter: { backgroundColor: colors.green, borderColor: colors.green },
  filterText: { color: '#657169', fontSize: 10, fontWeight: '600' },
  selectedFilterText: { color: '#FFFFFF' },
  filterCount: { color: '#89958D', fontSize: 9, fontWeight: '700' },
  selectedFilterCount: { color: '#CDE6D5' },
  listHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  listTitle: { color: colors.ink, fontSize: 14, fontWeight: '800' },
  resultCount: { color: colors.muted, fontSize: 10 },
  productCard: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.line, borderRadius: 16, paddingHorizontal: 13, paddingTop: 13, paddingBottom: 11, marginBottom: 9 },
  productTop: { flexDirection: 'row', alignItems: 'center' },
  productIcon: { width: 41, height: 41, alignItems: 'center', justifyContent: 'center', borderRadius: 13, backgroundColor: '#F4F5F1' },
  productEmoji: { fontSize: 20 },
  productCopy: { flex: 1, marginLeft: 10, marginRight: 6 },
  productName: { color: colors.ink, fontSize: 11, fontWeight: '800' },
  productMeta: { color: colors.muted, fontSize: 9, marginTop: 4 },
  stockBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 7, paddingVertical: 5, borderRadius: 10, backgroundColor: colors.paleGreen },
  lowStockBadge: { backgroundColor: '#FFF1E9' },
  stockDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: colors.green },
  lowStockDot: { backgroundColor: colors.red },
  stockBadgeText: { color: colors.green, fontSize: 8, fontWeight: '700' },
  lowStockText: { color: colors.red },
  productBottom: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#F0F1EE', marginTop: 11, paddingTop: 9 },
  quantityLabel: { color: colors.muted, fontSize: 8, fontWeight: '700', letterSpacing: 0.8 },
  quantityValue: { color: colors.ink, fontSize: 15, fontWeight: '800', marginTop: 3 },
  unitsText: { color: colors.muted, fontSize: 9, fontWeight: '500' },
  productActions: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  price: { color: colors.ink, fontSize: 11, fontWeight: '700' },
  stepper: { flexDirection: 'row', gap: 5 },
  stepperButton: { width: 27, height: 27, borderRadius: 9, backgroundColor: '#F1F3EF', alignItems: 'center', justifyContent: 'center' },
  disabledButton: { opacity: 0.45 },
  addStepButton: { backgroundColor: colors.green },
  stepperSymbol: { color: colors.ink, fontSize: 17, lineHeight: 21, fontWeight: '500' },
  addStepSymbol: { color: '#FFFFFF', fontSize: 15 },
  emptyState: { alignItems: 'center', paddingHorizontal: 24, paddingVertical: 45, borderRadius: 17, borderWidth: 1, borderColor: colors.line, backgroundColor: '#FFFFFF' },
  emptyEmoji: { fontSize: 31, marginBottom: 12 },
  emptyTitle: { color: colors.ink, fontSize: 14, fontWeight: '800' },
  emptySubtitle: { color: colors.muted, fontSize: 10, textAlign: 'center', marginTop: 6 },
  emptyAction: { paddingHorizontal: 13, paddingVertical: 9, borderRadius: 10, backgroundColor: colors.green, marginTop: 15 },
  emptyActionText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  modalBackdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(20, 33, 25, 0.48)' },
  modalCard: { maxHeight: '92%', backgroundColor: '#FFFFFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 21, paddingTop: 10, paddingBottom: Platform.OS === 'ios' ? 28 : 20 },
  modalHandle: { width: 38, height: 4, borderRadius: 2, alignSelf: 'center', backgroundColor: '#DDE2DD', marginBottom: 16 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  modalTitle: { color: colors.ink, fontSize: 19, fontWeight: '800', letterSpacing: -0.4 },
  modalSubtitle: { color: colors.muted, fontSize: 10, marginTop: 4 },
  closeButton: { width: 31, height: 31, borderRadius: 10, backgroundColor: '#F1F3EF', alignItems: 'center', justifyContent: 'center' },
  closeButtonText: { color: colors.ink, fontSize: 21, lineHeight: 24 },
  fieldLabel: { color: '#647169', fontSize: 9, fontWeight: '800', letterSpacing: 0.8, marginBottom: 7, marginTop: 8 },
  fieldInput: { minHeight: 43, borderWidth: 1, borderColor: colors.line, borderRadius: 11, paddingHorizontal: 12, color: colors.ink, fontSize: 11, backgroundColor: '#FCFDFC' },
  categoryOptions: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginBottom: 5 },
  categoryChip: { paddingHorizontal: 10, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: colors.line, backgroundColor: '#FFFFFF' },
  selectedCategory: { borderColor: colors.green, backgroundColor: colors.paleGreen },
  categoryText: { color: '#657169', fontSize: 9, fontWeight: '600' },
  selectedCategoryText: { color: colors.green, fontWeight: '800' },
  formRow: { flexDirection: 'row', gap: 10 },
  formColumn: { flex: 1 },
  formError: { color: colors.red, fontSize: 10, lineHeight: 15, marginTop: 11 },
  saveButton: { minHeight: 46, alignItems: 'center', justifyContent: 'center', borderRadius: 13, backgroundColor: colors.green, marginTop: 18 },
  saveButtonText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
});
