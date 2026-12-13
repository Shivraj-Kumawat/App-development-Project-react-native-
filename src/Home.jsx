import React, { useState } from 'react';
import { SectionList, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ItemForm from './components/ItemForm';
import ItemCard from './components/ItemCard';

const Home = () => {
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);

  const saveItem = data => {
    if (editingItem) {
      // purana item update
      setItems(items.map(i => (i.id === editingItem.id ? { ...i, ...data } : i)));
      setEditingItem(null);
    } else {
      // naya item add
      setItems([...items, { id: Date.now().toString(), ...data }]);
    }
  };

  const deleteItem = id => {
    setItems(items.filter(i => i.id !== id));
    if (editingItem?.id === id) {
      setEditingItem(null);
    }
  };

  // do alag lists
  const lowStock = items.filter(i => i.quantity <= i.limit);
  const inStock = items.filter(i => i.quantity > i.limit);

  return (
    <SafeAreaView style={styles.screen}>
      <SectionList
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        sections={[
          { title: `Khatam hone wale (${lowStock.length})`, data: lowStock },
          { title: `Stock theek hai (${inStock.length})`, data: inStock },
        ]}
        keyExtractor={item => item.id}
        ListHeaderComponent={
          <>
            <Text style={styles.heading}>Grocery App</Text>
            <ItemForm
              key={editingItem?.id ?? 'new'}
              item={editingItem}
              onSave={saveItem}
              onCancel={() => setEditingItem(null)}
            />
          </>
        }
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionTitle}>{section.title}</Text>
        )}
        renderItem={({ item }) => (
          <ItemCard
            item={item}
            onEdit={() => setEditingItem(item)}
            onDelete={() => deleteItem(item.id)}
          />
        )}
      />
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f2f2f2' },
  content: { padding: 16 },
  heading: { fontSize: 26, fontWeight: 'bold', color: '#222', marginBottom: 12 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    backgroundColor: '#f2f2f2',
    paddingVertical: 8,
  },
});