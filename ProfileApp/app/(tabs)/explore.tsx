import React, { useCallback, useState } from 'react';
import {
  View,
  FlatList,
  Text,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import { ProductItem } from '../../src/components/ProductItem';
import { products, Product } from '../../src/data/products';

export default function ProductsScreen() {
  const [refreshing, setRefreshing] = useState(false);

  const handleProductPress = useCallback((id: string) => {
    router.push(`/product/${id}`);
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: Product }) => (
      <ProductItem product={item} onPress={handleProductPress} />
    ),
    [handleProductPress]
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListHeaderComponent={
          <Text style={styles.header}>Products ({products.length})</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    paddingVertical: 8,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginHorizontal: 16,
    marginVertical: 12,
  },
});