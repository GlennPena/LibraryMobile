import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ConfirmationScreen({ route, navigation }) {
  const { form } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Book Submitted!</Text>

      <View style={styles.box}>
        <Text style={styles.label}>Title:</Text>
        <Text style={styles.value}>{form.title}</Text>

        <Text style={styles.label}>Author:</Text>
        <Text style={styles.value}>{form.author}</Text>

        <Text style={styles.label}>ISBN:</Text>
        <Text style={styles.value}>{form.isbn}</Text>

        <Text style={styles.label}>Published Date:</Text>
        <Text style={styles.value}>{form.published_date}</Text>

        <Text style={styles.label}>Genre:</Text>
        <Text style={styles.value}>{form.genre}</Text>
      </View>

      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 20,
    backgroundColor: '#e6dc53ff',
  },
  heading: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 20, 
    color: '#333',
  },
  box: {
    width: '50%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 20,
    alignItems: 'center',
  },
  label: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
    color: '#555',
    marginTop: 10,
  },
  value: {
    textAlign: 'center',
    fontSize: 16,
    color: '#000',
  },
});
