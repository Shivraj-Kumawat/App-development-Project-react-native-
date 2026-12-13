import React, { useState } from 'react';
import { Alert, Button, StyleSheet, TextInput, View } from 'react-native';

const ItemForm = ({ item, onSave, onCancel }) => {
  const [name, setName] = useState(item ? item.name : '');
  const [quantity, setQuantity] = useState(item ? String(item.quantity) : '');
  const [limit, setLimit] = useState(item ? String(item.limit) : '');

  const handleSave = () => {
    const qty = Number(quantity);
    const min = Number(limit);

    if (!name.trim() || !quantity || !limit || !(qty >= 0) || !(min >= 0)) {
      Alert.alert('Galat input', 'Naam, quantity aur limit sahi se bharo');
      return;
    }

    onSave({ name: name.trim(), quantity: qty, limit: min });
    setName('');
    setQuantity('');
    setLimit('');
  };

  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder="Item ka naam (jaise Rice)"
        placeholderTextColor="#888"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Quantity (jaise 5)"
        placeholderTextColor="#888"
        keyboardType="numeric"
        value={quantity}
        onChangeText={setQuantity}
      />
      <TextInput
        style={styles.input}
        placeholder="Kitna bachne par 'khatam hone wala' maane (jaise 2)"
        placeholderTextColor="#888"
        keyboardType="numeric"
        value={limit}
        onChangeText={setLimit}
      />
      <Button title={item ? 'Update Item' : 'Add Item'} onPress={handleSave} />
      {item && <Button title="Cancel" color="gray" onPress={onCancel} />}
    </View>
  );
};

export default ItemForm;

const styles = StyleSheet.create({
  form: { gap: 8, marginBottom: 16 },
  input: {
    backgroundColor: '#fff',
    color: '#222',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
  },
});