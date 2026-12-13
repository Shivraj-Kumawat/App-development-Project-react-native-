import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

const ItemCard = ({ item, onEdit, onDelete }) => {
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.qty}>Quantity: {item.quantity}</Text>
      </View>
      <Button title="Edit" onPress={onEdit} />
      <Button title="Delete" color="#c0392b" onPress={onDelete} />
    </View>
  );
};

export default ItemCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#222' },
  qty: { color: '#555' },
});